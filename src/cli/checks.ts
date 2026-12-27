import { analyzePluginBundle, parsePluginBundle, readZipEntriesSync } from "./plugin-host.js";

export interface Finding {
  severity: "error" | "warning";
  code: string;
  message: string;
  path?: string;
}

export interface CheckResult {
  ok: boolean;
  findings: Finding[];
  name?: string;
  version?: string;
}

function issuesOf(error: unknown): { path: (string | number)[]; message: string }[] | null {
  const issues = (error as { issues?: unknown }).issues;
  return Array.isArray(issues) ? (issues as { path: (string | number)[]; message: string }[]) : null;
}

export function checkPluginZip(zip: Buffer): CheckResult {
  try {
    const analysis = analyzePluginBundle(parsePluginBundle(zip));
    return { ok: analysis.ok, findings: analysis.findings, name: analysis.pluginId, version: analysis.version };
  } catch (error) {
    const issues = issuesOf(error);
    if (issues) {
      return {
        ok: false,
        findings: issues.map((i) => ({
          severity: "error",
          code: "manifest.invalid",
          message: `${i.path.length > 0 ? `${i.path.join(".")}: ` : ""}${i.message}`,
          path: "manifest.json",
        })),
      };
    }
    return { ok: false, findings: [{ severity: "error", code: "bundle.invalid", message: (error as Error).message }] };
  }
}

const THEME_MAX_PACKAGE_BYTES = 20 * 1024 * 1024;
const THEME_MAX_TEXT_BYTES = 1024 * 1024;
const THEME_MAX_ASSET_BYTES = 5 * 1024 * 1024;
const THEME_MAX_UNPACKED_BYTES = 24 * 1024 * 1024;
const THEME_MAX_ENTRIES = 150;
const THEME_MAX_TEMPLATES = 20;
const THEME_MAX_CONTENT_BYTES = 256 * 1024;
const THEME_KNOWN_FILES = ["theme.json", "layout.html", "style.css", "system.css", "menu.html", "content.json"];
const THEME_VOCABULARY = [...THEME_KNOWN_FILES, "templates/<name>.html", "assets/<file>"].join(", ");
const THEME_TEXT_EXTENSIONS = [".json", ".html", ".css"];
const THEME_ASSET_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
};
const THEME_ASSET_NAME = /^[a-z0-9][a-z0-9._-]{0,79}$/;
const THEME_TEMPLATE_NAME = /^[a-z0-9][a-z0-9-]{0,39}$/;
const ASSET_REF = /(^|[^A-Za-z0-9._/-])(?:\.\/)?assets\/([A-Za-z0-9._-]+)/g;
const URL_ATTR = /\b(src|srcset|href)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;

function sniff(bytes: Buffer): string | null {
  const ascii = (from: number, to: number) => bytes.subarray(from, to).toString("ascii");
  if (bytes.length >= 4 && ascii(0, 4) === "wOF2") return "font/woff2";
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length < 12) return null;
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(4, 8) === "ftyp" && (ascii(8, 12).startsWith("avif") || ascii(8, 12).startsWith("avis"))) return "image/avif";
  return null;
}

function extOf(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot).toLowerCase();
}

function normalizeThemePath(name: string): string | null {
  const p = name.replace(/\\/g, "/");
  if (p.startsWith("/") || /^[a-zA-Z]:/.test(p)) return null;
  const parts = p.split("/");
  if (parts.some((s) => s === "..")) return null;
  return parts.filter((s) => s !== "." && s !== "").join("/");
}

function assetRefs(value: string): string[] {
  return [...value.matchAll(ASSET_REF)].map((m) => m[2]!);
}

function htmlAssetRefs(html: string): string[] {
  return [...html.matchAll(URL_ATTR)].flatMap((m) => {
    const value = m[2]!;
    const inner = value[0] === '"' || value[0] === "'" ? value.slice(1, -1) : value;
    return assetRefs(inner);
  });
}

function cssAssetRefs(css: string): string[] {
  const refs: string[] = [];
  const hay = css.toLowerCase();
  let at = hay.indexOf("url(");
  while (at !== -1) {
    const close = css.indexOf(")", at + 4);
    if (close === -1) break;
    refs.push(...assetRefs(css.slice(at + 4, close).trimStart()));
    at = hay.indexOf("url(", close + 1);
  }
  return refs;
}

export function checkThemeEntries(raw: Map<string, Buffer>): CheckResult {
  const findings: Finding[] = [];
  const error = (message: string, path?: string) => findings.push({ severity: "error", code: "theme.invalid", message, path });

  const kept = new Map<string, Buffer>();
  for (const [rawName, bytes] of raw) {
    const p = normalizeThemePath(rawName);
    if (p === null) {
      error(`Theme package entry "${rawName}" points outside the package.`, rawName);
      continue;
    }
    if (!p) continue;
    const base = p.slice(p.lastIndexOf("/") + 1);
    if (p.startsWith("__MACOSX/") || base.startsWith("._") || base === ".DS_Store") continue;
    if (kept.has(p)) error(`Theme package entry "${rawName}" is duplicated.`, rawName);
    kept.set(p, bytes);
  }

  const paths = [...kept.keys()];
  const first = (p: string) => (p.includes("/") ? p.slice(0, p.indexOf("/")) : null);
  const root = paths.length > 0 ? first(paths[0]!) : null;
  const entries =
    root && root !== "templates" && root !== "assets" && paths.every((p) => first(p) === root)
      ? new Map(paths.map((p) => [p.slice(root.length + 1), kept.get(p)!]))
      : kept;
  if (entries.size === 0) error("Theme package is empty.");

  const assetNames = new Set<string>();
  let templates = 0;
  for (const [p, bytes] of entries) {
    const ext = extOf(p);
    if (p.startsWith("assets/")) {
      const rest = p.slice("assets/".length);
      if (rest.includes("/")) error(`Theme package entry "${p}" is not allowed: assets/ is flat, it may not contain subdirectories.`, p);
      else if (ext === ".svg") error(`Theme package entry "${p}" is not allowed: SVG is not supported as a theme asset.`, p);
      else if (!THEME_ASSET_TYPES[ext]) error(`Theme package entry "${p}" is not allowed: theme assets may only be ${Object.keys(THEME_ASSET_TYPES).join(", ")}.`, p);
      else if (!THEME_ASSET_NAME.test(rest)) error(`The file "${p}" has a name that isn't allowed. Use only lowercase letters, numbers, dots, dashes and underscores, up to 80 characters.`, p);
      else if (bytes.byteLength > THEME_MAX_ASSET_BYTES) error(`Theme package entry "${p}" exceeds the 5MB size limit for assets.`, p);
      else if (sniff(bytes) !== THEME_ASSET_TYPES[ext]) error(`Theme package entry "${p}" is not allowed: its contents are not ${THEME_ASSET_TYPES[ext]}.`, p);
      else assetNames.add(rest);
      continue;
    }
    if (!THEME_TEXT_EXTENSIONS.includes(ext)) {
      error(`Theme package entry "${p}" is not allowed: a package may only contain ${THEME_VOCABULARY}.`, p);
      continue;
    }
    if (bytes.byteLength > THEME_MAX_TEXT_BYTES) {
      error(`Theme package entry "${p}" exceeds the 1024KB size limit.`, p);
      continue;
    }
    if (p.startsWith("templates/")) {
      const rest = p.slice("templates/".length);
      if (ext !== ".html" || rest.includes("/") || !THEME_TEMPLATE_NAME.test(rest.slice(0, -".html".length))) {
        error(`Theme package entry "${p}" is not a valid template. Name a template templates/<name>.html, lowercase letters, numbers and hyphens (max 40 characters).`, p);
      } else {
        templates++;
      }
      continue;
    }
    if (!THEME_KNOWN_FILES.includes(p)) {
      error(`Theme package entry "${p}" is not part of the format: a package may only contain ${THEME_VOCABULARY}.`, p);
    }
  }
  if (templates > THEME_MAX_TEMPLATES) error(`Theme package ships ${templates} templates, but a package may ship at most ${THEME_MAX_TEMPLATES} templates.`);

  let name: string | undefined;
  let version: string | undefined;
  const manifestRaw = entries.get("theme.json");
  if (!manifestRaw) {
    error("Theme package is missing theme.json.");
  } else {
    let manifest: Record<string, unknown> | null = null;
    try {
      const parsed: unknown = JSON.parse(manifestRaw.toString("utf8"));
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) manifest = parsed as Record<string, unknown>;
    } catch {
      manifest = null;
    }
    if (!manifest) {
      error("theme.json isn't a JSON object.", "theme.json");
    } else {
      const { tokens, screenshotUrls, freeform } = manifest;
      if (tokens !== undefined && (typeof tokens !== "object" || tokens === null || Array.isArray(tokens))) error('theme.json "tokens" must be an object.', "theme.json");
      if (screenshotUrls !== undefined && !Array.isArray(screenshotUrls)) error('theme.json "screenshotUrls" must be an array of URLs.', "theme.json");
      if (freeform !== undefined && typeof freeform !== "boolean") error('theme.json "freeform" must be a boolean.', "theme.json");
      for (const key of ["slug", "name", "version"]) {
        if (typeof manifest[key] !== "string" || !(manifest[key] as string).trim()) error(`theme.json needs a "${key}".`, "theme.json");
      }
      name = typeof manifest.slug === "string" ? manifest.slug : undefined;
      version = typeof manifest.version === "string" ? manifest.version : undefined;
    }
  }

  const referenced: [string, string[]][] = [];
  for (const [p, bytes] of entries) {
    if (p === "layout.html" || p === "menu.html" || (p.startsWith("templates/") && p.endsWith(".html"))) referenced.push([p, htmlAssetRefs(bytes.toString("utf8"))]);
    if (p === "style.css" || p === "system.css") referenced.push([p, cssAssetRefs(bytes.toString("utf8"))]);
  }
  for (const [p, refs] of referenced) {
    for (const ref of refs) {
      if (!assetNames.has(ref)) error(`${p} references "assets/${ref}", which is not in the package's assets/ directory.`, p);
    }
  }

  const content = entries.get("content.json");
  if (content) {
    if (content.byteLength > THEME_MAX_CONTENT_BYTES) error("content.json is too large (max 256KB).", "content.json");
    else {
      try {
        const parsed = JSON.parse(content.toString("utf8")) as { pages?: unknown };
        if (!Array.isArray(parsed?.pages)) error('content.json must have a "pages" array.', "content.json");
      } catch {
        error("content.json isn't valid JSON.", "content.json");
      }
    }
  }

  return { ok: findings.length === 0, findings, name, version };
}

export function checkThemeZip(zip: Buffer): CheckResult {
  if (zip.byteLength > THEME_MAX_PACKAGE_BYTES) {
    return { ok: false, findings: [{ severity: "error", code: "theme.invalid", message: "Theme package is too large (max 20MB)." }] };
  }
  let raw: Map<string, Buffer>;
  try {
    raw = readZipEntriesSync(zip, {
      maxEntryBytes: THEME_MAX_ASSET_BYTES,
      maxTotalBytes: THEME_MAX_UNPACKED_BYTES,
      maxEntries: THEME_MAX_ENTRIES,
      refuseUnread: true,
      refuseSecondNames: true,
    });
  } catch (e) {
    return { ok: false, findings: [{ severity: "error", code: "theme.invalid", message: `Couldn't read the theme package: ${(e as Error).message}` }] };
  }
  return checkThemeEntries(raw);
}

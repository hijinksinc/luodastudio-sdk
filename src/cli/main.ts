import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { Luoda } from "../client.js";
import { LuodaError } from "../errors.js";
import { VERSION } from "../generated/version.js";
import { checkPluginZip, checkThemeZip, type CheckResult, type Finding } from "./checks.js";
import { collectDir, isDirectory } from "./files.js";
import { writeZip } from "./zip.js";

type Kind = "plugin" | "theme";

const HELP = `luoda ${VERSION}

Usage:
  luoda plugin pack [dir] [--out file.zip]     Zip a plugin folder the way the platform expects
  luoda plugin validate [dir|zip]              Run the platform's plugin checks locally
  luoda plugin submit [dir|zip]                Check, then submit the plugin for review
  luoda theme pack [dir] [--out file.zip]      Zip a theme folder
  luoda theme validate [dir|zip]               Check a theme package locally
  luoda theme submit [dir|zip]                 Check, then submit the theme to the marketplace
  luoda theme upload <siteId> [dir|zip]        Check, then upload it as a site's private theme and apply
                                               it to the site's draft
      [--starter-content]                      Also add the theme's starter pages

  dir defaults to the current folder. pack writes <name>-<version>.zip next to the folder.

Options:
  --json        Print the result as JSON
  -h, --help    Show this help
  -v, --version Show the version

Environment:
  LUODA_TOKEN   A personal access token with write access (submit and upload)
  LUODA_API     The API base URL (default https://api.luodastudio.com/api)
`;

class UsageError extends Error {}

interface Packed {
  zip: Buffer;
  filename: string;
  source: string;
  skipped: string[];
  result: CheckResult;
}

async function pack(kind: Kind, target: string): Promise<Packed> {
  const check = kind === "plugin" ? checkPluginZip : checkThemeZip;
  if (!(await isDirectory(target))) {
    const zip = await readFile(target);
    return { zip, filename: path.basename(target), source: target, skipped: [], result: check(zip) };
  }
  const { files, skipped } = await collectDir(target);
  const manifest = kind === "plugin" ? "manifest.json" : "theme.json";
  if (!files.some((f) => f.path === manifest)) {
    const nested = files.find((f) => f.path.endsWith(`/${manifest}`));
    const hint = nested ? ` It's in ${path.dirname(nested.path)}/, so run this on that folder.` : "";
    throw new UsageError(`${target} has no ${manifest} at its top level.${hint}`);
  }
  const zip = writeZip(files);
  const result = check(zip);
  const safe = (s: string) => /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(s) && !s.includes("..");
  const base = result.name && result.version && safe(result.name) && safe(result.version) ? `${result.name}-${result.version}` : path.basename(path.resolve(target));
  return { zip, filename: `${base}.zip`, source: target, skipped, result };
}

function line(f: Finding): string {
  return `  ${f.severity === "error" ? "error  " : "warning"}  ${f.path ? `${f.path}: ` : ""}${f.message} (${f.code})`;
}

function report(packed: Packed, json: boolean, extra: Record<string, unknown> = {}): void {
  const { result } = packed;
  if (json) {
    console.log(JSON.stringify({ ok: result.ok, name: result.name, version: result.version, findings: result.findings, skipped: packed.skipped, ...extra }, null, 2));
    return;
  }
  const label = result.name ? `${result.name}${result.version ? ` ${result.version}` : ""}` : packed.source;
  const errors = result.findings.filter((f) => f.severity === "error").length;
  const warnings = result.findings.length - errors;
  console.log(`${label}: ${errors === 0 ? "passes" : "fails"} (${errors} error${errors === 1 ? "" : "s"}, ${warnings} warning${warnings === 1 ? "" : "s"})`);
  for (const f of result.findings) console.log(line(f));
  if (packed.skipped.length > 0) console.log(`  left out: ${packed.skipped.join(", ")}`);
}

function client(): Luoda {
  const token = process.env.LUODA_TOKEN;
  if (!token) throw new UsageError("Set LUODA_TOKEN to a personal access token with write access.");
  return new Luoda({ token, baseUrl: process.env.LUODA_API || undefined, userAgent: "cli" });
}

function file(packed: Packed): File {
  return new File([new Uint8Array(packed.zip)], packed.filename, { type: "application/zip" });
}

async function run(argv: string[]): Promise<number> {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      out: { type: "string", short: "o" },
      json: { type: "boolean" },
      "starter-content": { type: "boolean" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  if (values.version) {
    console.log(VERSION);
    return 0;
  }
  const [kind, command, ...rest] = positionals;
  if (values.help || !kind) {
    console.log(HELP);
    return values.help ? 0 : 2;
  }
  if (kind !== "plugin" && kind !== "theme") throw new UsageError(`Unknown command "${kind}". Run luoda --help.`);
  const json = values.json === true;

  if (command === "upload" && kind === "theme") {
    const [siteId, target = "."] = rest;
    if (!siteId) throw new UsageError("luoda theme upload needs a site id. luoda.sites.listSites() or the editor's site settings show it.");
    const packed = await pack(kind, target);
    if (!json) report(packed, json);
    if (!packed.result.ok) {
      if (json) report(packed, json);
      return 1;
    }
    const res = await client().themes.uploadCustomTheme(siteId, { file: file(packed) }, values["starter-content"] ? { includeStarterContent: "1" } : undefined);
    if (json) report(packed, json, { uploaded: { siteId, theme: res.theme } });
    else console.log(`Applied ${res.theme.name} to the draft of ${siteId}. Publish the site to make it live.`);
    return 0;
  }

  const [target = "."] = rest;
  if (command === "pack") {
    if (!(await isDirectory(target))) throw new UsageError("pack takes a folder. To check a zip you already have, use validate.");
    const packed = await pack(kind, target);
    const out = values.out ?? path.join(path.dirname(path.resolve(target)), packed.filename);
    report(packed, json, { out: packed.result.ok ? out : null });
    if (!packed.result.ok) return 1;
    await writeFile(out, packed.zip);
    if (!json) console.log(`Wrote ${out} (${packed.zip.byteLength} bytes).`);
    return 0;
  }
  if (command === "validate") {
    const packed = await pack(kind, target);
    report(packed, json);
    return packed.result.ok ? 0 : 1;
  }
  if (command === "submit") {
    const packed = await pack(kind, target);
    if (!json) report(packed, json);
    if (!packed.result.ok) {
      if (json) report(packed, json);
      return 1;
    }
    if (kind === "plugin") {
      const res = await client().plugins.submitBundle({ file: file(packed) });
      if (json) report(packed, json, { submitted: res.version });
      else console.log(`Submitted ${res.version.pluginId} ${res.version.version}. Its status is ${res.version.status.replace("_", " ")}.`);
    } else {
      const res = await client().themes.submitPackage({ file: file(packed) });
      if (json) report(packed, json, { submitted: res });
      else {
        for (const w of res.warnings ?? []) console.log(`  warning  ${w}`);
        console.log(`Submitted ${res.slug} ${res.version}.${res.status ? ` Its status is ${res.status.replace("_", " ")}.` : ""}`);
      }
    }
    return 0;
  }
  throw new UsageError(`Unknown command "${kind} ${command ?? ""}". Run luoda --help.`);
}

function printError(error: unknown): void {
  if (error instanceof UsageError) {
    console.error(error.message);
    return;
  }
  if (error instanceof LuodaError) {
    console.error(`The API refused it: ${error.message} (${error.status}${error.code ? ` ${error.code}` : ""})`);
    const analysis = error.details?.analysis as { findings?: Finding[] } | undefined;
    for (const f of analysis?.findings ?? []) console.error(line(f));
    return;
  }
  if ((error as { code?: string }).code === "ENOENT") {
    console.error(`No such file or folder: ${(error as { path?: string }).path}`);
    return;
  }
  if ((error as { code?: string }).code?.startsWith("ERR_PARSE_ARGS")) {
    console.error(`${(error as Error).message}. Run luoda --help.`);
    return;
  }
  console.error(error);
}

run(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code;
  },
  (error: unknown) => {
    printError(error);
    process.exitCode = error instanceof UsageError || (error as { code?: string }).code?.startsWith("ERR_PARSE_ARGS") ? 2 : 1;
  },
);

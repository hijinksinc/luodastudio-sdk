import { execFileSync, spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readZipEntriesSync } from "./plugin-host.js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { checkPluginZip, checkThemeZip } from "./checks.js";
import { writeZip } from "./zip.js";

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PNG = Buffer.from("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489", "hex");
const MANIFEST = {
  id: "acme.hello",
  name: "Hello",
  version: "1.0.0",
  modules: [
    {
      type: "plugin.acme.hello",
      label: "Hello",
      template: { kind: "el", tag: "p", children: [{ kind: "text", value: "Hello" }] },
    },
  ],
};

let work: string;
let cli: string;

beforeAll(async () => {
  work = mkdtempSync(path.join(tmpdir(), "luoda-cli-"));
  const { buildCli } = (await import(path.join(pkgDir, "scripts/build-cli.mjs"))) as { buildCli: (out: string) => Promise<string> };
  cli = await buildCli(path.join(work, "cli.js"));
}, 60_000);

afterAll(() => rmSync(work, { recursive: true, force: true }));

function folder(name: string, files: Record<string, string | Buffer>): string {
  const dir = path.join(work, name);
  for (const [rel, data] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    writeFileSync(path.join(dir, rel), data);
  }
  return dir;
}

function luoda(args: string[], env: Record<string, string> = {}) {
  const res = spawnSync(process.execPath, [cli, ...args], {
    encoding: "utf8",
    env: { PATH: process.env.PATH ?? "", ...env },
  });
  return { code: res.status, out: `${res.stdout}${res.stderr}` };
}

describe("writeZip", () => {
  it("writes a deterministic zip the platform's reader and unzip both accept", () => {
    const files = [
      { path: "manifest.json", data: Buffer.from(JSON.stringify(MANIFEST)) },
      { path: "img/icon.png", data: PNG },
      { path: "big.txt", data: Buffer.from(Array.from({ length: 400 }, (_, i) => `line ${i * 7919}`).join("\n")) },
    ];
    const a = writeZip(files);
    expect(writeZip([...files].reverse()).equals(a)).toBe(true);
    const entries = readZipEntriesSync(a, { refuseUnread: true });
    expect([...entries.keys()]).toEqual(["big.txt", "img/icon.png", "manifest.json"]);
    expect(entries.get("big.txt")!.toString()).toContain("line 3159681");
    expect(a.byteLength).toBeLessThan(files.reduce((n, f) => n + f.data.byteLength, 0));
    const zipFile = path.join(work, "det.zip");
    writeFileSync(zipFile, a);
    expect(execFileSync("unzip", ["-t", zipFile], { encoding: "utf8" })).toContain("No errors detected");
  });
});

describe("plugin checks", () => {
  it("pass a good bundle and run the server's analyzer", () => {
    const result = checkPluginZip(writeZip([{ path: "manifest.json", data: Buffer.from(JSON.stringify(MANIFEST)) }]));
    expect(result).toMatchObject({ ok: true, name: "acme.hello", version: "1.0.0" });
  });

  it("turn manifest schema errors into one finding each", () => {
    const bad = { ...MANIFEST, version: "one" };
    const result = checkPluginZip(writeZip([{ path: "manifest.json", data: Buffer.from(JSON.stringify(bad)) }]));
    expect(result.ok).toBe(false);
    expect(result.findings[0]).toMatchObject({ code: "manifest.invalid", path: "manifest.json" });
    expect(result.findings[0]!.message).toMatch(/^version: /);
  });

  it("report a forbidden file the way the server does", () => {
    const result = checkPluginZip(
      writeZip([
        { path: "manifest.json", data: Buffer.from(JSON.stringify(MANIFEST)) },
        { path: "deploy.sh", data: Buffer.from("echo hi") },
      ]),
    );
    expect(result.findings).toEqual(expect.arrayContaining([expect.objectContaining({ code: "zip.forbidden_ext", severity: "error" })]));
  });
});

describe("theme checks", () => {
  const theme = (extra: Record<string, Buffer> = {}) =>
    new Map<string, Buffer>([
      ["theme.json", Buffer.from(JSON.stringify({ slug: "dawn", name: "Dawn", version: "1.0.0" }))],
      ["layout.html", Buffer.from('<main><img src="assets/hero.png"></main>')],
      ["assets/hero.png", PNG],
      ...Object.entries(extra),
    ]);

  it("accept a package, also inside one wrapper folder", () => {
    expect(checkThemeZip(writeZip([...theme()].map(([p, data]) => ({ path: p, data })))).ok).toBe(true);
    expect(checkThemeZip(writeZip([...theme()].map(([p, data]) => ({ path: `dawn/${p}`, data })))).ok).toBe(true);
  });

  it("reject each documented mistake", () => {
    const cases: [Record<string, Buffer>, RegExp][] = [
      [{ "header.html": Buffer.from("<p>") }, /"header.html" is not part of the format/],
      [{ "README.md": Buffer.from("#") }, /"README.md" is not allowed/],
      [{ "assets/logo.svg": Buffer.from("<svg/>") }, /SVG is not supported/],
      [{ "assets/img/logo.png": PNG }, /assets\/ is flat/],
      [{ "assets/fake.png": Buffer.from("not a png at all") }, /its contents are not image\/png/],
      [{ "style.css": Buffer.from("body{background:url(assets/missing.webp)}") }, /references "assets\/missing.webp"/],
      [{ "templates/Bad Name.html": Buffer.from("<p>") }, /not a valid template/],
    ];
    for (const [extra, message] of cases) {
      const result = checkThemeZip(writeZip([...theme(extra)].map(([p, data]) => ({ path: p, data }))));
      expect(result.ok, String(message)).toBe(false);
      expect(result.findings.map((f) => f.message).join("\n")).toMatch(message);
    }
  });

  it("need theme.json with a slug, name and version", () => {
    const noManifest = new Map(theme());
    noManifest.delete("theme.json");
    expect(checkThemeZip(writeZip([...noManifest].map(([p, data]) => ({ path: p, data })))).findings[0]!.message).toBe(
      "Theme package is missing theme.json.",
    );
    const noVersion = theme({ "theme.json": Buffer.from(JSON.stringify({ slug: "dawn", name: "Dawn" })) });
    expect(checkThemeZip(writeZip([...noVersion].map(([p, data]) => ({ path: p, data })))).findings.map((f) => f.message)).toEqual([
      'theme.json needs a "version".',
    ]);
  });
});

describe("luoda command", () => {
  it("packs a plugin folder, leaving out hidden files, and names the zip from the manifest", () => {
    const dir = folder("hello", { "manifest.json": JSON.stringify(MANIFEST), ".DS_Store": "junk", ".git/HEAD": "ref" });
    const res = luoda(["plugin", "pack", dir]);
    expect(res.code, res.out).toBe(0);
    expect(res.out).toContain("acme.hello 1.0.0: passes (0 errors, 0 warnings)");
    expect(res.out).toContain("left out: .DS_Store, .git/");
    const zip = readFileSync(path.join(work, "acme.hello-1.0.0.zip"));
    expect([...readZipEntriesSync(zip).keys()]).toEqual(["manifest.json"]);
  });

  it("names the zip after the folder when theme.json's slug or version isn't a plain file name", () => {
    const outside = path.join(work, "escaped-1.0.0.zip");
    const dir = folder("theme-escape", {
      "theme.json": JSON.stringify({ slug: "../escaped", name: "Escape", version: "1.0.0" }),
      "layout.html": "<main></main>",
    });
    const res = luoda(["theme", "pack", dir]);
    expect(res.code, res.out).toBe(0);
    expect(existsSync(outside)).toBe(false);
    expect(existsSync(path.join(work, "theme-escape.zip"))).toBe(true);
    const slash = folder("theme-slash", {
      "theme.json": JSON.stringify({ slug: "dawn", name: "Dawn", version: "1.0.0/../../x" }),
      "layout.html": "<main></main>",
    });
    expect(luoda(["theme", "pack", slash]).code).toBe(0);
    expect(existsSync(path.join(work, "theme-slash.zip"))).toBe(true);
  });

  it("explains a manifest one folder down instead of zipping it", () => {
    const dir = folder("wrapped", { "hello/manifest.json": JSON.stringify(MANIFEST) });
    const res = luoda(["plugin", "validate", dir]);
    expect(res.code).toBe(2);
    expect(res.out).toContain("has no manifest.json at its top level. It's in hello/");
  });

  it("fails validate with exit code 1 and prints findings as JSON", () => {
    const dir = folder("broken", { "manifest.json": JSON.stringify({ ...MANIFEST, version: "one" }) });
    const res = luoda(["plugin", "validate", dir, "--json"]);
    expect(res.code).toBe(1);
    expect(JSON.parse(res.out)).toMatchObject({ ok: false, findings: [{ code: "manifest.invalid" }] });
  });

  it("validates a zip someone made by hand, wrapper folder and all", () => {
    const zipFile = path.join(work, "by-hand.zip");
    const src = folder("by-hand", {
      "dawn/theme.json": JSON.stringify({ slug: "dawn", name: "Dawn", version: "1.0.0" }),
      "dawn/assets/hero.png": PNG,
    });
    execFileSync("zip", ["-qr", zipFile, "dawn"], { cwd: src });
    const res = luoda(["theme", "validate", zipFile]);
    expect(res.code, res.out).toBe(0);
    expect(res.out).toContain("dawn 1.0.0: passes");
  });

  it("asks for a token before submitting", () => {
    const dir = folder("needs-token", { "manifest.json": JSON.stringify(MANIFEST) });
    const res = luoda(["plugin", "submit", dir]);
    expect(res.code).toBe(2);
    expect(res.out).toContain("Set LUODA_TOKEN");
  });

  it("rejects unknown commands and options", () => {
    expect(luoda(["widget", "pack"]).code).toBe(2);
    expect(luoda(["plugin", "pack", "--nope"]).code).toBe(2);
    expect(luoda(["--version"]).out.trim()).toMatch(/^\d+\.\d+\.\d+$/);
  });
});

interface Seen {
  method: string;
  url: string;
  auth: string | undefined;
  body: string;
}

async function fakeApi(handler: (req: Seen, count: number) => { status: number; body: unknown }) {
  const { createServer } = await import("node:http");
  const seen: Seen[] = [];
  const server = createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (c: Buffer) => chunks.push(c));
    req.on("end", () => {
      const entry = { method: req.method ?? "", url: req.url ?? "", auth: req.headers.authorization, body: Buffer.concat(chunks).toString("latin1") };
      seen.push(entry);
      const out = handler(entry, seen.length);
      res.writeHead(out.status, { "content-type": "application/json" });
      res.end(JSON.stringify(out.body));
    });
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const port = (server.address() as { port: number }).port;
  return { seen, url: `http://127.0.0.1:${port}/api`, close: () => new Promise<void>((r) => server.close(() => r())) };
}

function playgroundBuild(id: string) {
  return { id, pluginId: "acme.hello", name: "Hello", version: "1.0.0", expiresAt: "2026-12-17T10:00:00.000Z" };
}

function luodaAsync(args: string[], env: Record<string, string>) {
  const child = spawn(process.execPath, [cli, ...args], { env: { PATH: process.env.PATH ?? "", ...env } });
  let out = "";
  child.stdout.on("data", (d: Buffer) => (out += d.toString()));
  child.stderr.on("data", (d: Buffer) => (out += d.toString()));
  const done = new Promise<number | null>((r) => child.on("close", (code) => r(code)));
  const until = async (pattern: RegExp, ms = 10_000) => {
    const start = Date.now();
    while (!pattern.test(out)) {
      if (Date.now() - start > ms) throw new Error(`timed out waiting for ${pattern}: ${out}`);
      await new Promise((r) => setTimeout(r, 50));
    }
  };
  return { child, done, until, output: () => out };
}

describe("luoda plugin dev", () => {
  it("checks the folder, uploads it to the playground and prints the link", async () => {
    const api = await fakeApi(() => ({ status: 201, body: playgroundBuild("a".repeat(32)) }));
    const dir = folder("dev-once", { "manifest.json": JSON.stringify(MANIFEST) });
    const run = luodaAsync(["plugin", "dev", dir], { LUODA_TOKEN: "pat_test", LUODA_API: api.url, LUODA_PLUGINS_URL: "https://plugins.test/" });
    const code = await run.done;
    await api.close();
    expect(code, run.output()).toBe(0);
    expect(api.seen).toHaveLength(1);
    expect(api.seen[0]).toMatchObject({ method: "POST", url: "/api/plugins/playground/builds", auth: "Bearer pat_test" });
    expect(api.seen[0]!.body).toContain('name="file"; filename="acme.hello-1.0.0.zip"');
    expect(run.output()).toContain("Try it: https://plugins.test/playground?plugin=acme.hello");
  });

  it("never uploads a folder that fails the checks", async () => {
    const api = await fakeApi(() => ({ status: 201, body: playgroundBuild("a".repeat(32)) }));
    const dir = folder("dev-bad", { "manifest.json": JSON.stringify({ ...MANIFEST, version: "one" }) });
    const run = luodaAsync(["plugin", "dev", dir], { LUODA_TOKEN: "pat_test", LUODA_API: api.url });
    const code = await run.done;
    await api.close();
    expect(code).toBe(1);
    expect(api.seen).toHaveLength(0);
  });

  it("says the playground isn't open when the API answers 404", async () => {
    const api = await fakeApi(() => ({ status: 404, body: { message: "Not Found" } }));
    const dir = folder("dev-closed", { "manifest.json": JSON.stringify(MANIFEST) });
    const run = luodaAsync(["plugin", "dev", dir], { LUODA_TOKEN: "pat_test", LUODA_API: api.url });
    const code = await run.done;
    await api.close();
    expect(code).toBe(2);
    expect(run.output()).toContain("The plugin playground isn't open yet.");
  });

  it("uploads again on a change and deletes the build it replaced", async () => {
    const api = await fakeApi((req, n) =>
      req.method === "DELETE" ? { status: 200, body: { deleted: true } } : { status: 201, body: playgroundBuild(String(n).repeat(32).slice(0, 32)) },
    );
    const dir = folder("dev-watch", { "manifest.json": JSON.stringify(MANIFEST) });
    const run = luodaAsync(["plugin", "dev", dir, "--watch"], { LUODA_TOKEN: "pat_test", LUODA_API: api.url });
    await run.until(/Watching/);
    await new Promise((r) => setTimeout(r, 200));
    writeFileSync(path.join(dir, "manifest.json"), JSON.stringify({ ...MANIFEST, name: "Hello again" }));
    await run.until(/Change seen[\s\S]*Try it:/);
    await new Promise((r) => setTimeout(r, 200));
    run.child.kill("SIGTERM");
    const code = await run.done;
    await api.close();
    expect(code, run.output()).toBe(0);
    const calls = api.seen.map((s) => `${s.method} ${s.url}`);
    expect(calls).toEqual([
      "POST /api/plugins/playground/builds",
      "POST /api/plugins/playground/builds",
      `DELETE /api/plugins/playground/builds/${"1".repeat(32)}`,
    ]);
  }, 20_000);

  it("refuses --watch on a zip", () => {
    const zipFile = path.join(work, "watch.zip");
    writeFileSync(zipFile, writeZip([{ path: "manifest.json", data: Buffer.from(JSON.stringify(MANIFEST)) }]));
    const res = luoda(["plugin", "dev", zipFile, "--watch"], { LUODA_TOKEN: "pat_test" });
    expect(res.code).toBe(2);
    expect(res.out).toContain("--watch takes a folder");
  });
});

import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
const { Miniflare } = await import(process.env.MINIFLARE_MODULE ?? "miniflare");

const pkg = process.argv[2];
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith(".js") || name.endsWith(".mjs")) files.push(full);
  }
};
walk(path.join(pkg, "dist"));
const entry = path.join(pkg, "scripts/smoke/worker.mjs");
const all = [entry, path.join(pkg, "scripts/smoke/checks.mjs"), ...files];
const modules = Object.fromEntries(all.map((p) => [path.relative(pkg, p), { type: "esm", contents: readFileSync(p, "utf8") }]));
const mf = new Miniflare({
  workers: [
    {
      config: {
        name: "smoke",
        compatibilityDate: "2026-11-01",
        manifest: { mainModule: path.relative(pkg, entry), modules },
      },
    },
  ],
});
const res = await mf.dispatchFetch("http://localhost/");
const body = await res.json();
await mf.dispose();
console.log(body.ok ? `workerd (miniflare): ${body.passed.length} checks passed (${body.passed.join(", ")})` : `workerd failed: ${body.error}`);
process.exit(body.ok ? 0 : 1);

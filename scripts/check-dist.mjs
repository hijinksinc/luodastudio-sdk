import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const problems = [];

const specifiers = (text) => [
  ...[...text.matchAll(/^\s*(?:import|export)\b[^;]*?\bfrom\s*["']([^"']+)["']/gm)].map((m) => m[1]),
  ...[...text.matchAll(/^\s*import\s*["']([^"']+)["']/gm)].map((m) => m[1]),
  ...[...text.matchAll(/\bimport\(\s*["']([^"']+)["']\s*\)/g)].map((m) => m[1]),
];

const types = readFileSync(path.join(dist, "index.d.ts"), "utf8");
for (const spec of specifiers(types)) problems.push(`index.d.ts imports ${spec}`);
for (const m of types.matchAll(/\/\/\/\s*<reference\s+(?:types|path)=["']([^"']+)["']/g)) problems.push(`index.d.ts references ${m[1]}`);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
for (const file of walk(dist)) {
  const rel = path.relative(dist, file);
  if (file.endsWith(".d.ts")) {
    if (rel !== "index.d.ts") problems.push(`${rel} is a stray type file`);
    continue;
  }
  if (!file.endsWith(".js") && !file.endsWith(".json")) {
    problems.push(`${rel} should not be published`);
    continue;
  }
  if (!file.endsWith(".js")) continue;
  for (const spec of specifiers(readFileSync(file, "utf8"))) {
    const builtin = rel === "cli.js" && spec.startsWith("node:");
    if (!builtin && !spec.startsWith("./") && !spec.startsWith("../")) problems.push(`${rel} imports ${spec}`);
  }
}

if (problems.length > 0) {
  console.error(`dist is not publishable:\n${problems.map((p) => `- ${p}`).join("\n")}`);
  process.exit(1);
}
console.log("dist: one bundled index.d.ts, no imports outside the package");

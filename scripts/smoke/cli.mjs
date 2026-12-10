import { runChecks } from "./checks.mjs";

const runtime = typeof Bun !== "undefined" ? `bun ${Bun.version}` : typeof Deno !== "undefined" ? `deno ${Deno.version.deno}` : `node ${process.versions.node}`;
const passed = await runChecks();
console.log(`${runtime}: ${passed.length} checks passed (${passed.join(", ")})`);

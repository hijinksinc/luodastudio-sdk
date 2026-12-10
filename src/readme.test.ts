import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("README", () => {
  it("every TypeScript example compiles against the SDK", () => {
    const readme = readFileSync(path.join(pkgDir, "README.md"), "utf8");
    const blocks = [...readme.matchAll(/```ts\n([\s\S]*?)```/g)].map((m) => m[1]);
    expect(blocks.length).toBeGreaterThan(3);

    const work = path.join(pkgDir, "src/.readme-check");
    rmSync(work, { recursive: true, force: true });
    mkdirSync(work, { recursive: true });
    const files = blocks.map((code, i) => {
      const prelude = [
        'import type { Luoda as ReadmeLuoda } from "../index.js";',
        /\bconst siteId\b/.test(code) ? "" : "declare const siteId: string;",
        /\bconst luoda\b/.test(code) ? "" : "declare const luoda: ReadmeLuoda;",
        "export {};",
      ];
      const file = path.join(work, `example${i}.ts`);
      writeFileSync(file, `${prelude.join("\n")}\n${code.replaceAll('"@luodastudio/sdk"', '"../index.js"')}`);
      return file;
    });

    try {
      const program = ts.createProgram(files, {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.NodeNext,
        moduleResolution: ts.ModuleResolutionKind.NodeNext,
        lib: ["lib.es2022.d.ts", "lib.dom.d.ts"],
        types: ["node"],
        strict: true,
        noEmit: true,
        skipLibCheck: true,
      });
      const errors = ts
        .getPreEmitDiagnostics(program)
        .filter((d) => d.file && files.includes(path.resolve(d.file.fileName)))
        .map((d) => `${path.basename(d.file!.fileName)}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
      expect(errors).toEqual([]);
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  });
});

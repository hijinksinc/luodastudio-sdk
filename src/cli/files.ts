import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import type { ZipInput } from "./zip.js";

export interface Collected {
  files: ZipInput[];
  skipped: string[];
}

function isSkipped(name: string): boolean {
  return name.startsWith(".") || name === "__MACOSX" || name === "Thumbs.db" || name === "desktop.ini";
}

export async function collectDir(root: string, exclude: string[] = []): Promise<Collected> {
  const excluded = new Set(exclude.map((p) => path.resolve(p)));
  const files: ZipInput[] = [];
  const skipped: string[] = [];

  async function walk(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(root, full).split(path.sep).join("/");
      if (isSkipped(entry.name)) {
        skipped.push(entry.isDirectory() ? `${rel}/` : rel);
        continue;
      }
      if (excluded.has(path.resolve(full))) continue;
      if (entry.isDirectory()) await walk(full);
      else if (entry.isFile()) files.push({ path: rel, data: await readFile(full) });
      else skipped.push(rel);
    }
  }

  await walk(root);
  return { files, skipped };
}

export async function isDirectory(target: string): Promise<boolean> {
  return (await stat(target)).isDirectory();
}

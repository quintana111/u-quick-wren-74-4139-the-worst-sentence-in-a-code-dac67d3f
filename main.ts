import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ENTRY =
  "The diff is 4,000 lines, the description just says 'fixes stuff', and the only test you added asserts true equals true.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return join(resolve(envDir), "entry.txt");
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) return resolve(envPath);
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    if (existsSync(p) && statSync(p).isDirectory()) return join(p, "entry.txt");
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

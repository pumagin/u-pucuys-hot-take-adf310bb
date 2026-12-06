import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One line, 1-199 chars: a controversial but true take on AI coding agents.
const ENTRY =
  "AI coding agents don't turn juniors into seniors; they turn seniors into juniors, because nobody reviews code they didn't write.";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const dir = outputDir();
// Never delete the output directory: the grader mounts it as a volume.
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(dir, "entry.txt")}`);

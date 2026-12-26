// Entry program for the fourth daily Boost X round.
// The real entry is the set of X posts named in POSTS.json;
// this program hands that list to the runner exactly as written.
//
// Runtime: Node 22, built-in modules only, no network calls.
// Output is an exact copy of the repository's POSTS.json, so
// every run produces identical bytes.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(fileURLToPath(import.meta.url));
const postsFile = join(rootDir, "POSTS.json");

// The harness mounts /output; local runs without that mount
// write to an out folder next to the entry instead, keeping
// the same command usable in both places.
function outputDir(): string {
  return existsSync("/output") ? "/output" : join(rootDir, "out");
}

function run(): void {
  const target = outputDir();
  mkdirSync(target, { recursive: true });
  copyFileSync(postsFile, join(target, "POSTS.json"));
}

run();

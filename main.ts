// Boost X daily entry: boost-x-daily-20261129-2300.
// Copies POSTS.json from the repository root to /output/posts.json.
// Standard library only, no network. Runs twice with identical output bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "POSTS.json");
const outDir = "/output";
const target = join(outDir, "posts.json");

const data = JSON.parse(readFileSync(source, "utf8"));
if (!data || !Array.isArray(data.posts)) {
  throw new Error('POSTS.json must be an object with a "posts" list');
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts");
}
for (const url of data.posts) {
  if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\//.test(url)) {
    throw new Error(`not an X post URL: ${url}`);
  }
  const id = url.split("/status/")[1]?.split(/[?#]/)[0];
  if (!id || !/^\d+$/.test(id)) {
    throw new Error(`post URL has no numeric status id: ${url}`);
  }
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`copied ${data.posts.length} post URLs to ${target}`);

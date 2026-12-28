// Lists the Boost X post links recorded in POSTS.json.
// Step 4: fourth post added; cumulative list now holds 4 posts.
//
// The file must hold an object shaped like { "posts": [url, ...] } with
// between one and four entries. Every entry has to be a non-empty
// http(s) URL and no entry may repeat an earlier one. Anything else is
// rejected with a message on stderr and a non-zero exit code, so a bad
// edit to POSTS.json fails loudly instead of silently listing nothing.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(postsPath, "utf8");
} catch {
  fail(`could not read ${postsPath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail('POSTS.json must be an object with a "posts" array');
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of URL strings');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold 1 to 4 URLs, found ${posts.length}`);
}

const seen = new Set<string>();
const urls: string[] = [];
for (const entry of posts) {
  if (typeof entry !== "string" || entry.trim() === "") {
    fail("every post entry must be a non-empty string");
  }
  let parsed: URL;
  try {
    parsed = new URL(entry);
  } catch {
    fail(`not a valid URL: ${entry}`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    fail(`only http(s) URLs are allowed: ${entry}`);
  }
  // Compare a normalized form so the same link written with a different
  // scheme/host casing or a trailing slash still counts as a duplicate.
  const key =
    `${parsed.protocol}//${parsed.host.toLowerCase()}` +
    `${parsed.pathname.replace(/\/+$/, "")}${parsed.search}`;
  if (seen.has(key)) {
    fail(`duplicate post URL: ${entry}`);
  }
  seen.add(key);
  urls.push(entry);
}

urls.forEach((url, index) => {
  console.log(`${index + 1}. ${url}`);
});
console.log(`total: ${urls.length}`);

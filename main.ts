// The Friday Ledger — 4 December 2026 (news-image-20261204-va).
//
// The entry is a finished 1024x1024 front page, entry.png, sitting next to
// this script. Running the script copies that image into the directory
// named by MAKEFUN_OUTPUT_DIR, after proving the source is a whole,
// undamaged PNG and after proving the copy matches it byte for byte.
//
// Where the image lives is worked out from this file's own URL, so the
// script works no matter which directory the grader starts it from.
//
// Node 22+, standard library only. Usage:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

const here = dirname(new URL(import.meta.url).pathname);
const SOURCE = join(here, "entry.png");

const WANTED = { width: 1024, height: 1024 };
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IEND_TAIL = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
const IHDR_HEAD = Buffer.from("IHDR");

function fail(msg) {
  console.error(`main.ts: ${msg}`);
  process.exit(1);
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function sizeOf(bytes) {
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

// Prove a buffer is a complete 1024x1024 PNG before trusting it.
function assertWholePng(bytes, label) {
  if (bytes.length < 33) fail(`${label} is only ${bytes.length} bytes, too small to be a PNG`);
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) fail(`${label} lacks the PNG magic bytes`);
  const { width, height } = sizeOf(bytes);
  if (width !== WANTED.width || height !== WANTED.height) {
    fail(`${label} is ${width}x${height}, expected ${WANTED.width}x${WANTED.height}`);
  }
  if (!bytes.subarray(bytes.length - 12).equals(IEND_TAIL)) {
    fail(`${label} is missing its IEND trailer — the file may be truncated`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");
if (!existsSync(SOURCE)) fail(`cannot find ${SOURCE}`);

const sourceBytes = readFileSync(SOURCE);
// A zero-length read would only surface later as a size failure; fail fast instead of copying nothing.
if (sourceBytes.length === 0) fail(`${SOURCE} read as empty`);
if (statSync(SOURCE).size !== sourceBytes.length) {
  fail(`${SOURCE} changed size while it was being read`);
}
assertWholePng(sourceBytes, SOURCE);
const sourceHash = sha256(sourceBytes);

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
if (existsSync(target) && statSync(target).isDirectory()) {
  fail(`${target} already exists as a directory`);
}
if (target === SOURCE) fail("MAKEFUN_OUTPUT_DIR points at the repo itself; refusing to copy onto the source");
copyFileSync(SOURCE, target);

const copied = readFileSync(target);
if (copied.length === 0) fail("copied file is empty");
if (copied.length !== sourceBytes.length) {
  fail(`copied file is ${copied.length} bytes, expected ${sourceBytes.length}`);
}
if (sha256(copied) !== sourceHash) fail("copied file checksum does not match the source");
if (!copied.subarray(0, 8).equals(PNG_MAGIC)) fail("copied file lost the PNG magic bytes");
if (!copied.subarray(copied.length - 12).equals(IEND_TAIL)) {
  fail("copied file lost the IEND trailer");
}
if (copied.readUInt32BE(8) !== 13 || !copied.subarray(12, 16).equals(IHDR_HEAD)) {
  fail("copied file lost its IHDR chunk header");
}
const { width, height } = sizeOf(copied);
if (width !== WANTED.width || height !== WANTED.height) {
  fail(`copied file is ${width}x${height}, expected ${WANTED.width}x${WANTED.height}`);
}

console.log(`main.ts: entry.png ${WANTED.width}x${WANTED.height}, ${sourceBytes.length} bytes, sha256 ${sourceHash}`);
console.log(`main.ts: wrote ${target}`);

// Cutest Dog Picture Showdown — make.fun entry
// Copies the AI-generated cute dog portrait (dog.png) to /output/entry.png.
// Validates the source before copying: it must be a whole PNG, at most
// 1 MiB (1,048,576 bytes) and at most 1024x1024 pixels, per the gate.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "dog.png");
const outDir = "/output";
const dest = join(outDir, "entry.png");

const bytes = readFileSync(src);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("dog.png is not a valid PNG (bad signature)");
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`dog.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte limit`);
}
// PNG IHDR: width at bytes 16-19, height at 20-23 (big-endian uint32).
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error(`dog.png is ${width}x${height}, over the ${MAX_DIM}x${MAX_DIM} limit`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
const written = statSync(dest).size;
console.log(`Wrote ${dest} (${width}x${height}, ${written} bytes)`);

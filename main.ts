/**
 * make.fun entrypoint for news-image-20261204.
 *
 * Copies the committed front page to the output directory. No network, no
 * input, stdlib only. The output is byte-identical to the committed PNG.
 */

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  openSync,
  readSync,
  closeSync,
  statSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(resolve(outputDir), "entry.png");

if (!existsSync(source)) {
  console.error(`main: the committed image is missing: ${source}`);
  process.exit(1);
}

const info = statSync(source);
if (!info.isFile()) {
  console.error(`main: entry.png is not a regular file: ${source}`);
  process.exit(1);
}
if (info.size > MAX_BYTES) {
  console.error(
    `main: entry.png is ${info.size} bytes, over the ${MAX_BYTES}-byte limit; ` +
      "rebuild it with `node render.mjs` before packaging.",
  );
  process.exit(1);
}

const fd = openSync(source, "r");
const header = Buffer.alloc(8);
try {
  readSync(fd, header, 0, 8, 0);
} finally {
  closeSync(fd);
}
if (!header.equals(PNG_SIGNATURE)) {
  console.error(`main: entry.png is not a PNG (bad signature): ${source}`);
  process.exit(1);
}

mkdirSync(resolve(outputDir), { recursive: true });
copyFileSync(source, target);

if (statSync(target).size !== info.size) {
  console.error(`main: copy at ${target} is incomplete; expected ${info.size} bytes`);
  process.exit(1);
}

console.log(`main: copied ${info.size} bytes to ${target}`);

#!/usr/bin/env node
// Build-time renderer: screenshots index.html at exactly 1024x1024 with Edge.

import { spawnSync } from "node:child_process";
import { existsSync, statSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here);
const html = join(repo, "index.html");
const png = join(repo, "entry.png");

const candidates = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "msedge.exe",
].filter(Boolean);

const edge = candidates.find((candidate) => {
  if (candidate === "msedge.exe") return true;
  return existsSync(candidate);
});

if (!edge) {
  console.error("render: Microsoft Edge not found; set EDGE_PATH.");
  process.exit(1);
}

if (!existsSync(html)) {
  console.error(`render: missing ${html}`);
  process.exit(1);
}

rmSync(png, { force: true });

const args = [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1024,1024",
  `--screenshot=${png}`,
  pathToFileURL(html).href,
];

console.log(`render: ${edge}`);
const result = spawnSync(edge, args, {
  stdio: "inherit",
  windowsHide: true,
  timeout: 120_000,
});

if (result.error) {
  console.error(`render: failed to start Edge: ${result.error.message}`);
  process.exit(1);
}
if (result.status !== 0) {
  console.error(`render: Edge exited with ${result.status}`);
  process.exit(1);
}
if (!existsSync(png) || statSync(png).size === 0) {
  console.error(`render: Edge did not write ${png}`);
  process.exit(1);
}

console.log(`render: wrote ${png} (${statSync(png).size} bytes)`);

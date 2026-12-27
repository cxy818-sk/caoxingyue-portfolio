import fs from "node:fs";
import path from "node:path";

const base = (process.env.GITHUB_PAGES_BASE || "/caoxingyue-portfolio/").replace(/\/?$/, "/");
if (base === "/") process.exit(0);

const distDir = path.resolve("dist");
const topDirs = fs
  .readdirSync(distDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort((a, b) => b.length - a.length);

const textExts = new Set([".html", ".js", ".mjs", ".css", ".json", ".svg"]);
let rewrittenFiles = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!textExts.has(path.extname(entry.name).toLowerCase())) continue;

    const before = fs.readFileSync(full, "utf8");
    let after = before;

    for (const topDir of topDirs) {
      const escaped = topDir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp("([\\s\"'`(=])/" + escaped + "/", "g");
      after = after.replace(re, (_, prefix) => `${prefix}${base}${topDir}/`);
    }

    after = after.replace(/([\s"'`(=])\/favicon\.svg/g, (_, prefix) => `${prefix}${base}favicon.svg`);

    if (after !== before) {
      fs.writeFileSync(full, after);
      rewrittenFiles += 1;
    }
  }
}

walk(distDir);
console.log(`Rewrote root-relative public asset paths for ${base} in ${rewrittenFiles} files.`);

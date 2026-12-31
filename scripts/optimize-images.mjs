import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = path.join(root, "public/assets/optimized");
const index = path.join(root, "src/lib/image-previews.json");
const manifest = existsSync(index) ? JSON.parse(readFileSync(index, "utf8")) : {};
const allowed = new Set(["blog.wangyunzi.com", "album.wangyunzi.com", "bu.dusays.com", "picgocloud.com", "cdn.pixabay.com", "cdn.sspai.com", "cdn1.npcdn.net", "img.imsun.org", "forum-zh.obsidian.md", "media.self.com"]);
const raster = /\.(jpe?g|png|webp|avif)$/i;
const nativeWebp = /\.(jpe?g|png)\/webp$/i;
const automatic = process.argv.includes("--auto");
const nativeWebpOnly = process.argv.includes("--native-webp-paths");
const inputs = new Set();
function add(value) {
  if (nativeWebpOnly && !nativeWebp.test(value)) return;
  if (value.startsWith("/") && !value.startsWith("//")) {
    if (raster.test(value) && !value.startsWith("/assets/optimized/")) inputs.add(value);
    return;
  }
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password && !url.port && !url.search && !url.hash && allowed.has(url.hostname) && (raster.test(url.pathname) || (url.hostname === "blog.wangyunzi.com" && nativeWebp.test(url.pathname)))) inputs.add(value);
  } catch {}
}
for (const dir of automatic ? ["src/content"] : ["src/content", "src/data"]) {
  const folder = path.join(root, dir);
  if (!existsSync(folder)) continue;
  for (const file of readdirSync(folder, { recursive: true }).filter((name) => /\.(mdx?|json)$/i.test(name))) {
    const text = readFileSync(path.join(folder, file), "utf8");
    if (automatic && /^draft:\s*true\b/im.test(text.split(/^---\s*$/m)[1] ?? "")) continue;
    for (const match of text.matchAll(/(?:https:\/\/|(?<=\]\(|\bsrc=["']|^cover:\s*|^image:\s*|["']))[^\s<>"'`()]+/gm)) add(match[0]);
  }
}
for (const match of readFileSync(path.join(root, "src/ashe.config.ts"), "utf8").matchAll(/["']((?:https:\/\/|\/)[^"']+)["']/g)) add(match[1]);
for (const src of ["/ashe/assets/images/rae.jpg", "https://picgocloud.com/m/2e146b87-5f8b-4a9b-adfb-d150c689ccd3.jpeg", "https://blog.wangyunzi.com/2025/09/201320.JPG"]) add(src);

function remote(src) {
  return new Promise((resolve, reject) => {
    const child = spawn("curl", ["-fsS", "--connect-timeout", "5", "--max-time", "18", "--max-filesize", "20000000", "--", src], { stdio: ["ignore", "pipe", "ignore"], windowsHide: true });
    const chunks = [];
    child.stdout.on("data", (chunk) => chunks.push(chunk));
    child.once("error", reject);
    child.once("close", (code) => code === 0 ? resolve(Buffer.concat(chunks)) : reject(new Error(`curl ${code}`)));
  });
}

mkdirSync(out, { recursive: true });
// Give newly published images priority over previously unavailable ones.
const queue = [...inputs].sort((a, b) => Number(!!manifest[a]?.retryAfter) - Number(!!manifest[b]?.retryAfter));
const now = Date.now();
const stats = { found: queue.length, cached: 0, generated: 0, unchanged: 0, unavailable: 0, originalBytes: 0, largestPreviewBytes: 0 };
const failedHosts = {};
function save() {
  const json = JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))) + "\n";
  if (!existsSync(index) || readFileSync(index, "utf8") !== json) writeFileSync(index, json);
}
async function processImage(src) {
  const previous = manifest[src];
  const cached = Object.hasOwn(manifest, src) && (!previous || previous.variants.every(({ path: url }) => existsSync(path.join(root, "public", url))));
  if (!src.startsWith("/") && cached && (!previous?.retryAfter || (automatic && previous.retryAfter > now))) {
    stats.cached++;
    return;
  }
  try {
    const local = src.startsWith("/") ? realpathSync(path.resolve(root, "public", `.${src}`)) : null;
    if (local && (!local.startsWith(path.join(root, "public") + path.sep) || statSync(local).size > 20000000)) throw new Error("local path");
    const input = local ? readFileSync(local) : await remote(src);
    const hash = createHash("sha256").update(input).digest("hex").slice(0, 20);
    if (local && cached && (previous?.sourceHash === hash || previous?.variants[0]?.path.startsWith("/assets/optimized/" + hash + "-"))) {
      stats.cached++;
      return;
    }
    const image = sharp(input, { limitInputPixels: 40000000 });
    const meta = await image.metadata();
    const width = meta.autoOrient?.width ?? meta.width;
    const height = meta.autoOrient?.height ?? meta.height;
    if (!width || !height || (meta.pages ?? 1) > 1 || input.length < 24000) { manifest[src] = local ? { sourceHash: hash, variants: [] } : null; stats.unchanged++; return; }
    const widths = [...new Set([Math.min(width, 640), Math.min(width, 1280)])];
    const variants = [];
    let bytes = 0;
    for (const w of widths) {
      const { data, info } = await image.clone().rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
      if (data.length >= input.length * .9) continue;
      const name = `${hash}-${info.width}.webp`;
      if (!existsSync(path.join(out, name))) writeFileSync(path.join(out, name), data);
      variants.push({ path: `/assets/optimized/${name}`, width: info.width, height: info.height });
      bytes = data.length;
    }
    manifest[src] = { width, height, variants };
    if (local && !variants.length) manifest[src].sourceHash = hash;
    if (variants.length) { stats.generated++; stats.originalBytes += input.length; stats.largestPreviewBytes += bytes; }
    else stats.unchanged++;
  } catch {
    // Empty variants keep the original URL working until the next retry.
    if (automatic && !src.startsWith("/")) {
      manifest[src] = { variants: [], retryAfter: now + (previous?.retryAfter ? 7 : 1) * 86400000 };
    }
    stats.unavailable++;
    const host = src.startsWith("/") ? "local" : new URL(src).hostname;
    failedHosts[host] = (failedHosts[host] || 0) + 1;
  }
}
let cursor = 0;
await Promise.all(Array.from({ length: 12 }, async () => {
  while (cursor < queue.length) {
    const n = cursor++;
    await processImage(queue[n]);
    if (!automatic && n % 25 === 0) { save(); console.log(JSON.stringify(stats)); }
  }
}));
save();
console.log(JSON.stringify({ ...stats, failedHosts }, null, 2));

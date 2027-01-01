import { mkdir, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = "public/gallery";
const scriptTime = (await stat(new URL(import.meta.url))).mtimeMs;
const sizes = [
  { width: 240, quality: 72 },
  { width: 768, quality: 79 },
  { width: 1440, quality: 83 },
];

// Only generate derivatives for travel photos. Keep the original available for fullscreen.
const photos = [];
for (const dir of await readdir(root, { withFileTypes: true })) {
  if (!dir.isDirectory() || ["ART", "Publications", "previews"].includes(dir.name)) continue;
  const out = join(root, "previews", dir.name);
  await mkdir(out, { recursive: true });
  for (const name of await readdir(join(root, dir.name))) {
    if (/\.(jpe?g|png|webp)$/i.test(name)) {
      photos.push({ source: join(root, dir.name, name), output: join(out, name) });
    }
  }
}

let generated = 0;
async function prepare({ source, output }) {
  const modified = Math.max(scriptTime, (await stat(source)).mtimeMs);
  for (const { width, quality } of sizes) {
    const target = `${output}.${width}.webp`;
    const existing = await stat(target).catch(error => {
      if (error.code !== "ENOENT") throw error;
    });
    if (existing?.size && existing.mtimeMs >= modified) continue;
    await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(target);
    generated++;
  }
}

// Limit concurrent decodes when generating the entire archive on a fresh checkout.
for (let i = 0; i < photos.length; i += 4) {
  await Promise.all(photos.slice(i, i + 4).map(prepare));
}
console.log(`Gallery: ${photos.length} photos, ${generated} previews generated.`);

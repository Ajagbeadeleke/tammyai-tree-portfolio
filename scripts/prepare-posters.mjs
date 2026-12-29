/**
 * Turns whatever is in public/posters into small, fast images in public/img.
 *   name.webp     player poster, 9:16, 60KB or less
 *   name-sm.webp  fruit and list thumbnail
 *   name-og.jpg   1200x630 link-preview card
 * public/img is rebuilt from scratch every time and never committed.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/posters";
const OUT = "public/img";
const LIMIT = 60 * 1024;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

async function webp(input, w, h, limit, to) {
  for (const quality of [80, 70, 60, 48, 36, 24]) {
    const buf = await sharp(input).rotate().resize(w, h, { fit: "cover" }).webp({ quality }).toBuffer();
    if (buf.length <= limit || quality === 24) return fs.writeFileSync(to, buf);
  }
}

const files = (fs.existsSync(SRC) ? fs.readdirSync(SRC) : []).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const logo = await sharp("public/logo.png").resize(120, 120).toBuffer();

await Promise.all(
  files.map(async (f) => {
    const input = path.join(SRC, f);
    const out = path.join(OUT, f.replace(/\.[^.]+$/, ""));
    try {
      await webp(input, 720, 1280, LIMIT, `${out}.webp`);
      await webp(input, 270, 480, 20 * 1024, `${out}-sm.webp`);
      const card = await sharp(input).rotate().resize(354, 630, { fit: "cover" }).toBuffer();
      await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#013A80" } })
        .composite([
          { input: card, left: 423, top: 0 },
          { input: logo, left: 60, top: 60 },
        ])
        .jpeg({ quality: 82 })
        .toFile(`${out}-og.jpg`);
    } catch {
      console.warn(`  Note: the poster "${f}" could not be read as an image, so that video uses the plain blue cover instead.`);
    }
  }),
);
console.log(`  Posters ready: ${files.length}.`);

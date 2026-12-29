/**
 * Checks data/videos.json before every build. If anything is wrong the build
 * stops, and the site that is already live stays exactly as it is.
 *
 * Optional arguments (used for testing): <path to json> <path to videos folder>
 */
import fs from "node:fs";
import path from "node:path";
import { slugify, youtubeId } from "../lib/slug.mjs";

const JSON_PATH = process.argv[2] ?? "data/videos.json";
const VIDEO_DIR = process.argv[3] ?? "public/videos";
const CATEGORIES = ["AI UGC", "Product Ad", "Micro-Drama", "Static"];
const FIELDS = ["title", "brand", "category", "file", "embedUrl", "description", "featured", "seat", "hidden", "date", "duration"];
const MB = 1024 * 1024;

const errors = [];
const warnings = [];
const placeholders = [];

function finish() {
  for (const w of warnings) console.warn(`  Note: ${w}`);
  if (errors.length) {
    console.error(`\nThe site was NOT updated. ${errors.length === 1 ? "One thing needs" : `${errors.length} things need`} fixing in data/videos.json:\n`);
    errors.forEach((e, i) => console.error(`  ${i + 1}. ${e}`));
    console.error("\nYour live site is safe and has not changed. Fix the above, commit again, and it will rebuild.\nHelp: see ADD-A-VIDEO.md\n");
    process.exit(1);
  }
}

let text;
try {
  text = fs.readFileSync(JSON_PATH, "utf8").replace(/^\uFEFF/, "");
} catch {
  errors.push(`The file ${JSON_PATH} is missing.`);
  finish();
}

let data;
try {
  data = JSON.parse(text);
} catch (e) {
  const pos = Number(/position (\d+)/.exec(e.message)?.[1] ?? NaN);
  const line = Number(/line (\d+)/.exec(e.message)?.[1] ?? NaN) || (Number.isNaN(pos) ? null : text.slice(0, pos).split("\n").length);
  let hint = "Look for a missing comma between two entries, a comma after the last entry, or a missing quote mark.";
  if (/[“”]/.test(text)) hint = "There are curly quotes (“ ”) in the file. Replace them with straight quotes (\").";
  errors.push(`The file has a typing mistake${line ? ` on or just above line ${line}` : ""}. ${hint}`);
  finish();
}

if (!data || !Array.isArray(data.videos)) {
  errors.push('The "videos" list is missing. The file must contain "videos": [ ... ].');
  finish();
}
if (data.videos.length === 0) errors.push('The "videos" list is empty. Keep at least one video in it.');

const onDisk = fs.existsSync(VIDEO_DIR) ? fs.readdirSync(VIDEO_DIR) : [];
const seen = { title: new Map(), file: new Map(), embedUrl: new Map(), slug: new Map(), seat: new Map() };
const isText = (v) => typeof v === "string" && v.trim() !== "";

data.videos.forEach((v, i) => {
  const n = i + 1;
  if (!v || typeof v !== "object" || Array.isArray(v)) {
    errors.push(`Entry ${n} is not a proper entry. Copy the "_template" block and fill it in.`);
    return;
  }
  const name = isText(v.title) ? `Entry ${n} ("${v.title.trim()}")` : `Entry ${n}`;
  const bad = (m) => errors.push(`${name}: ${m}`);

  for (const f of ["title", "brand", "category"]) {
    if (!isText(v[f])) bad(`"${f}" is missing or empty.`);
  }
  if (isText(v.category) && !CATEGORIES.includes(v.category)) {
    bad(`category "${v.category}" is not one of the four choices. Use exactly one of: ${CATEGORIES.join(", ")}.`);
  }
  for (const f of Object.keys(v)) {
    if (!FIELDS.includes(f)) warnings.push(`${name}: "${f}" is not a field the site knows, so it is ignored. Check the spelling.`);
  }

  const hasFile = isText(v.file);
  const hasEmbed = isText(v.embedUrl);
  if (!hasFile && !hasEmbed) bad('needs a video. Add "file" (an mp4 name) or "embedUrl" (a YouTube link).');
  if (hasFile && hasEmbed) bad('has both "file" and "embedUrl". Keep one and delete the other.');

  if (hasFile) {
    if (/[\\/]/.test(v.file)) bad(`"file" should be only the file name, like "glow-serum.mp4", without any folder.`);
    else if (!/\.mp4$/i.test(v.file)) bad(`"${v.file}" is not an mp4. Export the video as .mp4 and use that name.`);
    else if (!onDisk.includes(v.file)) {
      const near = onDisk.find((d) => d.toLowerCase() === v.file.trim().toLowerCase());
      bad(
        near
          ? `the file is called "${near}" but the entry says "${v.file}". Capital letters and spaces must match exactly.`
          : `"${v.file}" was not found in public/videos. Upload it there, or fix the name.`,
      );
    } else {
      const mb = fs.statSync(path.join(VIDEO_DIR, v.file)).size / MB;
      if (mb > 20) bad(`"${v.file}" is ${mb.toFixed(1)}MB. The limit is 20MB. Compress it (aim for 6MB or less) and upload again.`);
      else if (mb > 6) warnings.push(`${name}: "${v.file}" is ${mb.toFixed(1)}MB. It works, but 6MB or less plays faster on phones.`);
    }
  }
  if (hasEmbed && !youtubeId(v.embedUrl)) bad(`"embedUrl" is not a YouTube video link. Copy the link from YouTube's Share button.`);

  if (v.seat !== undefined && !(Number.isInteger(v.seat) && v.seat >= 1 && v.seat <= 30)) {
    bad(`"seat" must be a whole number from 1 to 30, without quote marks.`);
  }
  for (const f of ["featured", "hidden"]) {
    if (v[f] !== undefined && typeof v[f] !== "boolean") bad(`"${f}" must be true or false, without quote marks.`);
  }
  if (v.description !== undefined && typeof v.description !== "string") bad('"description" must be text inside quote marks.');
  if (v.date !== undefined && !(typeof v.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.date) && !Number.isNaN(Date.parse(v.date)) && new Date(v.date).toISOString().startsWith(v.date))) {
    bad('"date" must be a real date written like "2027-01-31".');
  }
  if (v.duration !== undefined && !(typeof v.duration === "number" && v.duration > 0)) bad('"duration" must be a number of seconds, without quote marks.');

  const unique = (map, key, message) => {
    if (map.has(key)) bad(message(map.get(key)));
    else map.set(key, n);
  };
  if (isText(v.title)) {
    const slug = slugify(v.title);
    const key = v.title.trim().toLowerCase();
    if (!slug) bad("the title needs at least one letter or number from A-Z, 0-9.");
    else if (seen.title.has(key)) bad(`has the same title as entry ${seen.title.get(key)}. Every title must be different.`);
    else {
      seen.title.set(key, n);
      unique(seen.slug, slug, (o) => `the title is too close to entry ${o}: both make the web address /work/${slug}. Change a word.`);
    }
    if (/^todo\b/i.test(v.title.trim()) || (isText(v.brand) && /^todo\b/i.test(v.brand.trim()))) {
      placeholders.push(n);
    }
  }
  if (hasFile) unique(seen.file, v.file.toLowerCase(), (o) => `uses the same file as entry ${o} ("${v.file}"). Each entry needs its own video.`);
  if (hasEmbed) unique(seen.embedUrl, youtubeId(v.embedUrl) ?? v.embedUrl, (o) => `uses the same YouTube video as entry ${o}.`);
  if (Number.isInteger(v.seat) && !v.hidden) unique(seen.seat, v.seat, (o) => `wants seat ${v.seat}, but entry ${o} already has it. Pick another number or delete the "seat" line.`);
});

if (data.videos.length && data.videos.every((v) => v?.hidden)) errors.push('Every video has "hidden": true, so there is nothing to show. Unhide at least one.');
if (placeholders.length) {
  warnings.push(`still marked TODO: entr${placeholders.length === 1 ? "y" : "ies"} ${placeholders.join(", ")}. Google will not list their share pages until the title and brand are real.`);
}
if (process.env.CF_PAGES && !process.env.NEXT_PUBLIC_SITE_URL) {
  warnings.push("NEXT_PUBLIC_SITE_URL is not set in Cloudflare Pages. Links for Google will point at a temporary address until you set it (see README).");
}

finish();
console.log(`  videos.json is good: ${data.videos.length} video${data.videos.length === 1 ? "" : "s"}.`);

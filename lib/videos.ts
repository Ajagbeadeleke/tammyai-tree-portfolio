import fs from "node:fs";
import path from "node:path";
import data from "@/data/videos.json";
import { assignSeats, type Placed } from "./seating";
import { mp4Seconds } from "./mp4-duration";
import { posterKey, slugify, youtubeId } from "./slug.mjs";

export type Category = "AI UGC" | "Product Ad" | "Micro-Drama" | "Static";

/** What the owner types in data/videos.json. date and duration are optional extras. */
type RawVideo = {
  title: string;
  brand: string;
  category: Category;
  file?: string;
  embedUrl?: string;
  description?: string;
  featured?: boolean;
  seat?: number;
  hidden?: boolean;
  date?: string;
  duration?: number;
};

export type Video = Placed & {
  number: number;
  slug: string;
  title: string;
  brand: string;
  category: Category;
  description: string;
  src?: string;
  embed?: string;
  poster?: string;
  thumb?: string;
  seconds?: number;
};

export type VideoDetail = Video & { date?: string; ogImage: string; placeholder: boolean };

const PUBLIC = path.join(process.cwd(), "public");
const asset = (p: string) => (fs.existsSync(path.join(PUBLIC, p)) ? p : undefined);

function load(): VideoDetail[] {
  const raw = (data as { videos: RawVideo[] }).videos.filter((v) => !v.hidden);
  const seats = assignSeats(raw);
  return raw.map((v, i) => {
    const key = posterKey(v);
    const yt = v.embedUrl ? youtubeId(v.embedUrl) : null;
    const url = (p: string) => p.split("/").map(encodeURIComponent).join("/");
    const poster = asset(`/img/${key}.webp`);
    const thumb = asset(`/img/${key}-sm.webp`);
    const og = asset(`/img/${key}-og.jpg`);
    return {
      ...seats[i],
      number: i + 1,
      slug: slugify(v.title),
      title: v.title.trim(),
      brand: v.brand.trim(),
      category: v.category,
      description:
        v.description?.trim() ||
        `${/^[aeiou]/i.test(v.category) ? "An" : "A"} ${v.category} video for ${v.brand.trim()}, a beauty product ad made by TammyAI Creative.`,
      src: v.file ? url(`/videos/${v.file}`) : undefined,
      embed: yt ? `https://www.youtube-nocookie.com/embed/${yt}` : undefined,
      poster: poster && url(poster),
      thumb: thumb && url(thumb),
      seconds: v.duration ?? (v.file ? mp4Seconds(path.join(PUBLIC, "videos", v.file)) : undefined),
      date: v.date,
      ogImage: og ? url(og) : "/og.jpg",
      // Unfinished entries stay viewable but are kept away from search engines.
      placeholder: /^todo\b/i.test(v.title.trim()) || /^todo\b/i.test(v.brand.trim()),
    };
  });
}

export const VIDEOS = load();

/** Only the fields the browser needs. */
export const CLIENT_VIDEOS: Video[] = VIDEOS.map(({ date, ogImage, placeholder, ...v }) => v);

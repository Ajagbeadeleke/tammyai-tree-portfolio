import type { Video } from "./videos";

export type PosterVideo = Pick<Video, "title" | "category" | "brand" | "poster" | "thumb">;

export const altFor = (v: Pick<Video, "title" | "category" | "brand">) => `${v.title} — ${v.category} video poster for ${v.brand}`;

import owner from "@/data/site.json";

/** Set NEXT_PUBLIC_SITE_URL in Cloudflare Pages. CF_PAGES_URL is only a safety net. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.CF_PAGES_URL ||
  "http://localhost:3000"
).replace(/\/+$/, "");

export const BRAND = "TammyAI Creative";
export const EMAIL = "tammyaicreative@gmail.com";
export const HANDLE = "@tammyaicreative";
export const INSTAGRAM = "https://www.instagram.com/tammyaicreative/";
export const X = "https://x.com/tammyaicreative";

export const HOME_TITLE = "AI UGC Creator for Beauty Brands | TammyAI Creative";
export const HOME_DESCRIPTION =
  "TammyAI Creative makes AI UGC ads and AI product videos for skincare, haircare and DTC beauty brands. Pick a fruit, watch the work, tell me your product.";

export const SAME_AS = [INSTAGRAM, X, owner.notionPortfolioUrl, owner.wixPortfolioUrl].filter(Boolean);

/** One build, one date. Used wherever a video has no date of its own. */
export const BUILD_DATE = new Date().toISOString();

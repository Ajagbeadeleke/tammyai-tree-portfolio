import type { MetadataRoute } from "next";
import { BUILD_DATE, SITE_URL } from "@/lib/site";
import { VIDEOS } from "@/lib/videos";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: BUILD_DATE },
    // TODO entries join the sitemap by themselves once their title and brand are real.
    ...VIDEOS.filter((v) => !v.placeholder).map((v) => ({ url: `${SITE_URL}/work/${v.slug}/`, lastModified: v.date ?? BUILD_DATE })),
  ];
}

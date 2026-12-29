import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Player } from "@/components/Player";
import { Poster } from "@/components/Poster";
import { altFor } from "@/lib/alt";
import { clock } from "@/lib/format";
import { videoSchema } from "@/lib/schema";
import { BRAND } from "@/lib/site";
import { CLIENT_VIDEOS, VIDEOS } from "@/lib/videos";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => VIDEOS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = VIDEOS.find((x) => x.slug === slug);
  if (!v) return {};
  const title = `${v.title} — ${v.category} for ${v.brand} | ${BRAND}`;
  const url = `/work/${v.slug}/`;
  const image = { url: v.ogImage, width: 1200, height: 630, alt: altFor(v) };
  return {
    title,
    description: v.description,
    alternates: { canonical: url },
    robots: v.placeholder ? { index: false, follow: true } : undefined,
    openGraph: { title, description: v.description, url, siteName: BRAND, type: "website", locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", site: "@tammyaicreative", title, description: v.description, images: [image] },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const i = VIDEOS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const v = VIDEOS[i];
  // Same category first, then whatever hangs next to it.
  const after = [...VIDEOS.slice(i + 1), ...VIDEOS.slice(0, i)];
  const related = [...after.filter((x) => x.category === v.category), ...after.filter((x) => x.category !== v.category)].slice(0, 2);
  const time = clock(v.seconds);

  return (
    <main id="main">
      <JsonLd data={videoSchema(v)} />
      <article className="wrap grid gap-8 pt-6 pb-20 md:grid-cols-[minmax(0,380px)_1fr] md:gap-14 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-24 lg:pt-10">
        <div className="mx-auto w-full max-w-[420px]">
          <Player video={CLIENT_VIDEOS[i]} />
        </div>
        <div className="flex flex-col items-start md:py-6">
          <p className="eyebrow">
            {v.category} for {v.brand}
          </p>
          <h1 className="display mt-4 text-[clamp(2.5rem,5.6vw,5rem)]">{v.title}</h1>
          <p className="mt-6 max-w-[50ch] text-lg">{v.description}</p>
          {time && <p className="mt-2 text-grey">Runs {time}</p>}
          <p className="mt-10 max-w-[40ch] text-lg font-medium">Tell me your product. I&rsquo;ll reply with an idea — no cost to look at it.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/#contact" className="btn btn-solid">
              Tell me your product
              <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" focusable="false" />
            </a>
            <a href="/#work" className="btn btn-line">
              See all the work
            </a>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line">
          <div className="wrap py-14 lg:py-20">
            <h2 id="related-title" className="display text-4xl">
              More from the <em>tree</em>
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {related.map((x) => (
                <li key={x.slug}>
                  <a href={`/work/${x.slug}/`} className="group flex items-center gap-5 rounded-2xl p-2 hover:bg-tint">
                    <Poster video={x} small className="aspect-[3/4] h-auto w-24 shrink-0 rounded-xl" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg leading-snug font-semibold group-hover:text-deep">{x.title}</span>
                      <span className="mt-1 block text-[0.9375rem] text-grey group-hover:text-ink">
                        {x.brand} · {x.category}
                      </span>
                    </span>
                    <ArrowRight size={20} strokeWidth={1.75} className="mr-3 shrink-0 text-deep" aria-hidden="true" focusable="false" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}

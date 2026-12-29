import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { ContactLinks } from "@/components/ContactLinks";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Showcase } from "@/components/Showcase";
import { WorkList } from "@/components/WorkList";
import { FAQ } from "@/lib/faq";
import { homeSchema } from "@/lib/schema";
import { BRAND, EMAIL, HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site";
import { CLIENT_VIDEOS } from "@/lib/videos";

const og = { url: "/og.jpg", width: 1200, height: 630, alt: "AI UGC ads that grow beauty brands. TammyAI Creative." };

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, url: "/", siteName: BRAND, type: "website", locale: "en_US", images: [og] },
  twitter: { card: "summary_large_image", site: "@tammyaicreative", title: HOME_TITLE, description: HOME_DESCRIPTION, images: [og] },
};

const FACTS = [
  ["Who", "Adeleke Ajagbe"],
  ["Where", "Abeokuta, Nigeria. Remote worldwide."],
  ["Languages", "English and Yoruba"],
  ["Works with", "Beauty brands, and agencies that need overflow or white-label help"],
];

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={homeSchema} />
      <Showcase videos={CLIENT_VIDEOS}>
        <Hero />

        <section id="work" aria-labelledby="work-title" className="wrap section !pt-14 lg:!pt-20">
          <div className="mb-8 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 id="work-title" className="display h2 max-w-[14ch]">
              AI UGC and product video <em>work</em>
            </h2>
            <p className="max-w-[44ch] text-lg">
              The same videos as the tree, in one quick list. DTC beauty ad creative for skincare, haircare and cosmetics. Tap a row to watch.
            </p>
          </div>
          <WorkList />
        </section>
      </Showcase>

      <Services />
      <Process />

      <section id="about" aria-labelledby="about-title" className="wrap section grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
        <div>
          <h2 id="about-title" className="display h2">
            About your AI video <em>creator</em>
          </h2>
          <div className="mt-8 max-w-[58ch] space-y-5 text-lg lg:mt-10">
            <p>
              I&rsquo;m Adeleke Ajagbe, the person behind TammyAI Creative. I&rsquo;m a beauty UGC creator who works with AI instead of a camera crew, and I pair
              AI filmmaking with social media and ad strategy.
            </p>
            <p>
              Pretty pictures are the easy part. My job is finding the idea that makes someone stop, then building a scene that feels like a real bathroom on a
              real morning. You deal with one person from first message to final file.
            </p>
            <p>AI-made people and scenes are disclosed properly. I never present a character as a real customer or a real testimonial.</p>
          </div>
        </div>
        <dl className="self-end border-t border-ink">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
              <dt className="text-grey">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="border-t border-line">
        <div className="wrap section grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="faq-title" className="display h2">
              <em>Questions</em> beauty brands ask
            </h2>
            <p className="mt-5 max-w-[36ch] text-lg">
              Yours not here?{" "}
              <a className="textlink" href={`mailto:${EMAIL}`}>
                Email me
              </a>{" "}
              and I&rsquo;ll answer it straight.
            </p>
          </div>
          <div className="faq border-t border-ink">
            {FAQ.map(({ q, a }, i) => (
              <details key={q} open={i === 0} className="border-b border-line">
                <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-lg font-semibold hover:text-deep lg:text-xl">
                  {q}
                  <ChevronRight size={20} strokeWidth={1.75} className="faq-icon shrink-0 rotate-90 text-deep" aria-hidden="true" focusable="false" />
                </summary>
                <p className="max-w-[62ch] pb-6">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="bg-tint">
        <div className="wrap section">
          <h2 id="contact-title" tabIndex={-1} className="display outline-none !shadow-none text-[clamp(3rem,9.6vw,8.5rem)]">
            Tell me your <em>product</em>
          </h2>
          <p className="mt-6 max-w-[46ch] text-xl lg:mt-8">Tell me your product. I&rsquo;ll reply with an idea — no cost to look at it.</p>
          <div className="mt-8">
            <ContactLinks />
          </div>
        </div>
      </section>
    </main>
  );
}

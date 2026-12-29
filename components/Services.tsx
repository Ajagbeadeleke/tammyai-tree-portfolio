import { ArrowRight } from "lucide-react";

const MAIN = {
  title: "AI UGC ads for beauty brands",
  body: "Vertical ads built hook first, because the opening two seconds decide whether anyone sees your product. I take your brief from idea to script to finished cut, sized for Reels, TikTok and paid placements. If you need Meta ads creative for beauty brands without casting a creator or waiting on a parcel, this is the quickest way to get something worth testing.",
};

const REST = [
  {
    title: "Skincare UGC creator",
    body: "Texture, routine and application, shown close enough to feel. I make TikTok UGC ads for skincare that look like someone’s own bathroom shelf: the serum on the fingertips, the cream sinking in, the evening routine at the sink. The wording stays claim-safe, so your ad talks about how a product feels and fits, without promising what it can’t prove.",
  },
  {
    title: "Haircare UGC creator",
    body: "Hair has to move to be believed. I make wash-day scenes, styling routines and the finished look in motion, from a slow detangle to the last shake-out in the mirror. Curls, coils, braids and straight hair each get their own rhythm and light, so the people who buy from you recognise their own routine on screen.",
  },
  {
    title: "AI product video ads",
    body: "Your product as the lead, made from the brand photos you already have. Clean hero shots, pours, swatches and packaging in motion, ready for a DTC or Shopify product page and for paid social. It is a good fit when you’re launching something new, or when the still images on your page have stopped earning attention.",
  },
  {
    title: "Micro-drama and static ads",
    body: "Two formats that support the main work. Micro-dramas are short scripted stories where a character wants something, hits a problem and leaves you needing the next part, with your product inside the plot. Static ads carry one message in one image. Both are handy for giving an account fresh angles beside your regular videos.",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line">
      <div className="wrap section">
        <h2 id="services-title" className="display h2 max-w-[17ch]">
          What I <em>make</em> for skincare and haircare brands
        </h2>
        <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-[0.92fr_1.4fr] lg:gap-16">
          <article className="flex flex-col rounded-3xl bg-deep p-7 text-white sm:p-10">
            <h3 className="font-display text-[clamp(2rem,3.2vw,2.875rem)] leading-none font-semibold tracking-[-0.02em]">{MAIN.title}</h3>
            <p className="mt-6 text-lg">{MAIN.body}</p>
            <a href="#contact" className="btn mt-9 self-start bg-white text-deep hover:bg-sky hover:text-ink lg:mt-auto">
              Tell me your product
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" focusable="false" />
            </a>
          </article>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-y-14">
            {REST.map((s) => (
              <article key={s.title}>
                <h3 className="font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-black">{s.title}</h3>
                <p className="mt-3">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

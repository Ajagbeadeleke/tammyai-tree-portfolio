import { FAQ } from "./faq";
import { isoDuration } from "./format";
import { BRAND, BUILD_DATE, EMAIL, HOME_DESCRIPTION, SAME_AS, SITE_URL } from "./site";
import type { VideoDetail } from "./videos";

const abs = (p: string) => `${SITE_URL}${p}`;
const ORG = abs("/#business");
const PERSON = abs("/#adeleke-ajagbe");

/**
 * Shapes follow schema.org and Google's structured data docs:
 *  ProfessionalService: name, url, logo/image, founder, areaServed (no address, price or rating: none are published)
 *  Person:              name, jobTitle, worksFor
 *  WebSite:             name, url, publisher
 *  FAQPage:             mainEntity[Question{name, acceptedAnswer{Answer{text}}}] = the visible FAQ, word for word
 */
export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG,
      name: BRAND,
      url: abs("/"),
      description: HOME_DESCRIPTION,
      logo: abs("/logo.png"),
      image: abs("/og.jpg"),
      email: EMAIL,
      founder: { "@id": PERSON },
      areaServed: "Worldwide",
      knowsAbout: ["AI UGC", "Beauty ad creative", "Skincare UGC", "Haircare UGC", "AI product video ads"],
      sameAs: SAME_AS,
    },
    { "@type": "Person", "@id": PERSON, name: "Adeleke Ajagbe", jobTitle: "AI UGC Creator", worksFor: { "@id": ORG }, url: abs("/#about") },
    { "@type": "WebSite", "@id": abs("/#website"), name: BRAND, url: abs("/"), inLanguage: "en", publisher: { "@id": ORG } },
    {
      "@type": "FAQPage",
      "@id": abs("/#faq"),
      mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

/**
 * VideoObject. Google requires name, thumbnailUrl and uploadDate, plus contentUrl or embedUrl.
 * duration is ISO 8601 and left out when unknown.
 */
export const videoSchema = (v: VideoDetail) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: v.title,
  description: v.description,
  thumbnailUrl: [abs(v.poster ?? v.ogImage)],
  uploadDate: v.date ? `${v.date}T00:00:00Z` : BUILD_DATE,
  ...(v.src ? { contentUrl: abs(v.src) } : { embedUrl: v.embed }),
  ...(v.seconds ? { duration: isoDuration(v.seconds) } : {}),
  publisher: { "@type": "Organization", name: BRAND, url: abs("/"), logo: abs("/logo.png") },
});

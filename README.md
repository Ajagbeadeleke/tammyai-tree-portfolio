# TammyAI Creative: tree portfolio

A one-page portfolio where every fruit on the tree plays a video. Static site, no database, no paid services.

- **Adding or changing a video:** see [ADD-A-VIDEO.md](ADD-A-VIDEO.md). You only ever touch `data/videos.json`, `public/videos` and `public/posters`.
- **Notion and Wix links for Google:** paste your public portfolio addresses into `data/site.json`.

## Put it online (GitHub + Cloudflare Pages, free)

1. Merge the site into the `main` branch on GitHub.
2. In [Cloudflare](https://dash.cloudflare.com), go to **Workers & Pages**, **Create**, **Pages**, **Connect to Git**, and choose this repository.
3. Settings:

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | Next.js (Static HTML Export) |
   | Build command | `npm run build` |
   | Build output directory | `out` |

   **Check the build command.** The preset may fill in `npx next build`. Change it to `npm run build`, or the video check and the cover shrinking will not run.
4. Under **Environment variables**, add:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | Your real address, like `https://your-domain.com`, no slash at the end. No domain yet? Use the `https://....pages.dev` address Cloudflare gives you. |
   | `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Optional. From Cloudflare, **Web Analytics**. Leave it out and no tracking script is added. |

5. **Save and Deploy.** From now on every commit to `main` updates the site in about 1 to 3 minutes.
6. Own domain: in the Pages project, **Custom domains**, **Set up a domain**. Then update `NEXT_PUBLIC_SITE_URL` and press **Retry deployment**, because the address is built into the pages.

If a build fails, the live site is left untouched. The build log says in plain words what to fix.

## Launch SEO checklist

- [ ] Replace all 12 TODO videos. TODO pages are marked "do not index" and stay out of the sitemap until then.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.
- [ ] [Google Search Console](https://search.google.com/search-console): add the domain, verify with the DNS TXT record in Cloudflare.
- [ ] [Bing Webmaster Tools](https://www.bing.com/webmasters): same, or import from Google.
- [ ] Submit `sitemap.xml` in both.
- [ ] In Search Console, request indexing for the home page and your three best work pages.
- [ ] Add the site link to: Instagram bio, X bio and pinned post, Notion portfolio, Wix portfolio, email signature.
- [ ] Upwork overview (as Adeleke): check Upwork's current rules on outside contact details first, because this site shows your email address.
- [ ] Keep the Notion and Wix portfolios live and linking here. They already carry signals, so do not delete them.

**What to expect.** A new domain ranks for "TammyAI Creative" first. Service searches like "skincare UGC creator" take weeks to months, plus more work pages and links from other sites. SEO compounds slowly. DMs and people who raise their hand will pay first.

## For developers

Next.js App Router (static export), TypeScript, Tailwind CSS 4, GSAP. Node 20.9 or newer.

```bash
npm install
npm run dev
```

| Where | What |
| --- | --- |
| `data/videos.json` | The videos |
| `data/seats.ts` | 30 fruit positions, prime spots first |
| `lib/seating.ts` | Hands out seats, seasons and phone groups |
| `lib/videos.ts` | Turns the list into slugs, covers and running times |
| `components/Tree.tsx` | Tree, fruit and all GSAP motion |
| `components/Showcase.tsx` | Which video is open, `#/work/...` links, focus return |
| `scripts/validate-videos.mjs` | Checks the list before each build (`npm run validate`) |
| `scripts/prepare-posters.mjs` | Makes small WebP covers and link-preview cards in `public/img` (not committed) |

`public/og.jpg` is a fixed picture of the tree with stand-in covers. Re-shoot it once the real covers are in.

import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { BRAND, SITE_URL } from "@/lib/site";
import "./globals.css";

/**
 * Static 600 roman + italic (about 41KB). The opsz/SOFT/WONK version was
 * measured at 271KB for the same two styles, too heavy for a headline font.
 */
const display = Fraunces({ subsets: ["latin"], weight: ["600"], style: ["normal", "italic"], display: "swap", variable: "--font-fraunces" });
const sans = Hanken_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-hanken" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND,
  openGraph: { siteName: BRAND, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", site: "@tammyaicreative", creator: "@tammyaicreative" },
};

export const viewport: Viewport = { themeColor: "#013A80", width: "device-width", initialScale: 1 };

const token = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="btn btn-solid fixed top-2 left-2 z-40 -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
        {token && <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token })} />}
      </body>
    </html>
  );
}

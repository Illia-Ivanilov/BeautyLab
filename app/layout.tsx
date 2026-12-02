import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MobileBar from "@/components/mobile-bar";
import SmoothScroll from "@/components/smooth-scroll";
import { seo, siteUrl } from "@/data/site";

const serif = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  // Demo project: keep out of search results. Remove when going real.
  robots: { index: false, follow: false },
  openGraph: { type: "website", locale: "uk_UA", siteName: "Beauty Lab", title: seo.title, description: seo.description, url: "/" },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

export const viewport: Viewport = { themeColor: "#F7F2EC" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-espresso focus:px-5 focus:py-3 focus:text-ivory focus:outline-ivory"
        >
          Перейти до змісту
        </a>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}

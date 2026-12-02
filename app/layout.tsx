import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MobileBar from "@/components/mobile-bar";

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
  title: "Beauty Lab – салон краси в Харкові",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <ReactLenis root />
        <Header />
        {children}
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}

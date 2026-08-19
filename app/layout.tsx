import type { Metadata } from "next";
import { Suspense } from "react";
import { Poppins, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionRoot from "@/components/MotionRoot";
import Preloader from "@/components/Preloader";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import { home } from "@/content/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cgacincy.org"),
  title: home.seoTitle,
  description: home.seoDescription,
  openGraph: {
    title: home.seoTitle,
    description: home.seoDescription,
    type: "website",
    locale: "en_US",
    siteName: "Common Good Alliance",
  },
  icons: { icon: "/images/cga-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <JsonLd />
        <Analytics />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Preloader />
        <Suspense fallback={null}>
          <MotionRoot>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </MotionRoot>
        </Suspense>
      </body>
    </html>
  );
}

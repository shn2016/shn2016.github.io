import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ServiceWorkerCleanup } from "@/components/system/ServiceWorkerCleanup";
import { siteConfig } from "@/lib/metadata";
import "@/styles/globals.css";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--dm-sans"
});
const serif = localFont({
  src: "./fonts/newsreader.woff2",
  weight: "200 800",
  adjustFontFallback: "Times New Roman",
  variable: "--newsreader"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description
  }
};

export const viewport: Viewport = {
  themeColor: "#fcfbf7",
  colorScheme: "light"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${sans.variable} ${serif.variable}`} data-scroll-behavior="smooth" lang="en">
      <body>
        <ServiceWorkerCleanup />
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Header />
        <main className="site-shell" id="content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

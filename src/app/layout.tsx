import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE, SEO, PERSON_SCHEMA } from "@/constants";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SEO.title,
  description: SEO.description,
  keywords: [...SEO.keywords],
  openGraph: {
    title: SEO.openGraph.title,
    description: SEO.openGraph.description,
    url: SITE.url,
    siteName: SEO.openGraph.siteName,
    images: [{ url: SEO.openGraph.image, width: SEO.openGraph.imageWidth, height: SEO.openGraph.imageHeight }],
    locale: SEO.openGraph.locale,
    type: SEO.openGraph.type,
  },
  twitter: {
    card: SEO.twitter.card,
    title: SEO.twitter.title,
    description: SEO.twitter.description,
  },
  robots: SEO.robots,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}>
      <body className="min-h-full bg-surface text-white font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(PERSON_SCHEMA),
        }} />
      </body>
    </html>
  );
}

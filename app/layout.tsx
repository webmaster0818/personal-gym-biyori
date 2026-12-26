import type { Metadata, Viewport } from "next";
import "./globals.css";
import PrBar from "@/components/PrBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "./site";

// 公開前は noindex（施主 12/24：公開までは noindex）。公開時は site.indexable と deploy 側 middleware の両方を切り替える
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s｜${site.name}` },
  description: site.tagline,
  alternates: { canonical: "./" },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <PrBar />
        <Header />
        <main className="wrap main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url + "/", publisher: { "@type": "Organization", name: site.operator } }) }}
        />
      </body>
    </html>
  );
}

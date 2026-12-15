import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { organizationSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Free GST, Zakat, Retail Math, PDF & Seller Profit Calculators`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "smarttoolhub india",
    "gst calculator india",
    "zakat calculator india",
    "landing cost calculator",
    "break even calculator",
    "jpg to pdf converter",
    "land area converter india",
    "unit price comparison calculator",
    "bill split calculator",
    "retail math calculator",
    "sell through calculator",
    "weeks of supply wos",
    "gmroi calculator",
    "open to buy otb",
    "upi qr code generator",
    "jpeg resizer online",
    "amazon india fee calculator",
    "flipkart seller fee calculator",
    "meesho profit calculator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: `${site.name} – Free GST, Zakat, Retail Math, PDF & Seller Profit Calculators`,
    description: site.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Header />
        {children}
        <Footer />
        <JsonLd data={organizationSchema()} />
        {site.adsenseClient && (
          <Script
            async
            strategy="lazyOnload"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`}
          />
        )}
      </body>
    </html>
  );
}

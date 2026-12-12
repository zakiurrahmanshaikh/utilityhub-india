import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for SmartToolHub India calculators and estimates.",
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: `${site.url}/disclaimer`,
    title: "Disclaimer",
    description: "Disclaimer for SmartToolHub India calculators and estimates.",
  },
};

export default function InfoPage() {
  return <StaticPage title="Disclaimer" description="Disclaimer for SmartToolHub India calculators and estimates." />;
}

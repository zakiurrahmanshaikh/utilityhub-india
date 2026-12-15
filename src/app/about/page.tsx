import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About SmartToolHub India",
  description: "Learn about SmartToolHub India at https://smarttoolhub.in and our free calculators, retail math tools, browser utilities, and marketplace calculators for India.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: `${site.url}/about`,
    title: "About SmartToolHub India",
    description: "Learn about SmartToolHub India at https://smarttoolhub.in and our free calculators, retail math tools, browser utilities, and marketplace calculators for India.",
  },
};

export default function InfoPage() {
  return <StaticPage title="About SmartToolHub India" description="Learn about SmartToolHub India at https://smarttoolhub.in and our free calculators, retail math tools, browser utilities, and marketplace calculators for India." />;
}

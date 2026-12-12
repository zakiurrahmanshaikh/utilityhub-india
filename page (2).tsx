import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for SmartToolHub India (https://smarttoolhub.in).",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: `${site.url}/privacy`,
    title: "Privacy Policy",
    description: "Privacy policy for SmartToolHub India (https://smarttoolhub.in).",
  },
};

export default function InfoPage() {
  return <StaticPage title="Privacy Policy" description="Privacy policy for SmartToolHub India (https://smarttoolhub.in)." />;
}

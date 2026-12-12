import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact SmartToolHub India",
  description: "Get in touch with SmartToolHub India for feedback, calculator requests, or corrections.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: `${site.url}/contact`,
    title: "Contact SmartToolHub India",
    description: "Get in touch with SmartToolHub India for feedback, calculator requests, or corrections.",
  },
};

export default function InfoPage() {
  return <StaticPage title="Contact SmartToolHub India" description="Get in touch with SmartToolHub India for feedback, calculator requests, or corrections." />;
}

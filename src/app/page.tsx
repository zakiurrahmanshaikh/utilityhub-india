import type { Metadata } from "next";
import Link from "next/link";
import ToolCard from "@/components/ToolCard";
import ToolSearch from "@/components/ToolSearch";
import FaqSection from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import HomeSeoContent from "@/content/home-seo";
import { categories, latestTools, popularTools, tools } from "@/lib/tools";
import { websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} – Free GST, Zakat, Retail Math & Seller Profit Calculators` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: `${site.name} – Free GST, Zakat, Retail Math & Seller Profit Calculators`,
    description: site.description,
  },
};

const trust = [
  { icon: "🔒", title: "Private by design", text: "Calculations run in your browser. The numbers you enter in our tools are not sent to our servers." },
  { icon: "🧾", title: "Transparent formulas", text: "Every tool shows how the answer is calculated, with worked examples you can check by hand." },
  { icon: "⚙️", title: "Clear assumptions", text: "Where a result depends on rates or fees that change, the values are editable and clearly labelled as examples." },
  { icon: "🇮🇳", title: "Built for India", text: "Amounts in rupees, Indian number formatting, GST, and tools for Amazon India, Flipkart and Meesho sellers." },
  { icon: "📱", title: "Fast and mobile-first", text: "Pre-built pages load quickly and every calculator is designed to be comfortable on a phone." },
  { icon: "🆓", title: "Free, no sign-up", text: "Open a tool and use it. No account, no download and no hidden steps." },
];

const faqs = [
  { q: "Is SmartToolHub India free to use?", a: "Yes. Every tool is free, with no registration or download." },
  { q: "Is my data safe?", a: "The numbers you enter are processed in your browser and are not sent to our servers. See the Privacy Policy for details on cookies and advertising." },
  { q: "How accurate are the calculators?", a: "They apply standard formulas to the values you enter, and each page explains the method. Results are only as accurate as your inputs, and rates, fees and rules can change." },
  { q: "Which tools are available?", a: "Zakat, GST, profit margin, retail math (sell-through, WOS, GMROI, OTB), discount, percentage, age, Amazon fee, Flipkart fee and Meesho profit calculators, grouped into Islamic, Business & Retail Math, Ecommerce and Daily Utility categories." },
  { q: "Why do some calculators have default values I can edit?", a: "Marketplace fees, retail planning targets and tax rates differ by product and change over time. The defaults are examples, so replace them with the figures from your own account, plan, invoice or official notification." },
  { q: "Are the results tax, financial or religious advice?", a: "No. They are estimates for general information. For tax filings, financial decisions or religious rulings, consult a Chartered Accountant, financial adviser or qualified scholar." },
  { q: "Do the tools work on my phone?", a: "Yes. The site is designed mobile-first and works in any modern mobile browser." },
  { q: "How can I suggest a new tool or report a mistake?", a: "Use the Contact page. Tool requests and corrections are welcome." },
];

export default function Home() {
  const index = tools.map(({ slug, name, description, keywords }) => ({ slug, name, description, keywords }));
  const quickLinks = popularTools().slice(0, 5);

  return (
    <main>
      <section className="overflow-hidden bg-gradient-to-b from-blue-700 to-blue-600 px-4 py-10 text-white sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center lg:col-span-6 lg:mx-0 lg:max-w-none lg:items-start lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-800/60 px-3.5 py-1 text-xs font-medium tracking-wide text-blue-100 ring-1 ring-white/15">
              <span aria-hidden>🇮🇳</span> Free Indian Calculators · No Sign-Up
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {site.tagline}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-blue-100 sm:text-lg">
              {site.description}
            </p>
            <div className="mt-6 w-full max-w-lg">
              <ToolSearch items={index} />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="text-xs font-medium text-blue-200">Popular:</span>
              {quickLinks.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-white hover:text-blue-700"
                >
                  {tool.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-md sm:max-w-lg lg:col-span-6 lg:max-w-none">
            <div className="relative mx-auto w-full">
              <img
                src="/smarttoolhub-hero.svg"
                alt="SmartToolHub India calculators for GST, Zakat, margin, retail math, and Indian e-commerce sellers"
                className="mx-auto block h-auto w-full object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4">
        <section className="mt-10" aria-labelledby="cats">
          <h2 id="cats" className="text-2xl font-semibold">Categories</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {categories.map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-xl border p-4 text-center transition hover:border-blue-500 hover:shadow-sm">
                <span className="text-3xl" aria-hidden>{c.icon}</span><span className="mt-2 block font-semibold">{c.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10" aria-labelledby="featured">
          <h2 id="featured" className="text-2xl font-semibold">Featured Tools</h2>
          <p className="mt-1 text-slate-600">Our most-used calculators for tax, Zakat, retail math, marketplace selling and everyday maths.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{popularTools().map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
        </section>

        <AdSlot />

        <section className="mt-6" aria-labelledby="latest">
          <h2 id="latest" className="text-2xl font-semibold">Latest Tools</h2>
          <p className="mt-1 text-slate-600">Recently added and updated calculators.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{latestTools().map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
        </section>

        <section className="mt-12" aria-labelledby="trust">
          <h2 id="trust" className="text-2xl font-semibold">Why Trust {site.name}?</h2>
          <p className="mt-1 text-slate-600">Simple, transparent tools that respect your time and your data.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trust.map((t) => (
              <div key={t.title} className="rounded-xl border p-4">
                <span className="text-2xl" aria-hidden>{t.icon}</span>
                <h3 className="mt-2 font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{t.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-500">Our calculators give estimates for general information and are not tax, financial, legal or religious advice. Read our <Link href="/disclaimer" className="underline">Disclaimer</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
        </section>

        <FaqSection faqs={faqs} />
        <HomeSeoContent />
      </div>
      <JsonLd data={websiteSchema()} />
    </main>
  );
}

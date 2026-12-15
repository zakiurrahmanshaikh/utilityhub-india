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
  title: { absolute: `${site.name} – Free GST, Zakat, Retail Math, PDF & Seller Profit Calculators` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: `${site.name} – Free GST, Zakat, Retail Math, PDF & Seller Profit Calculators`,
    description: site.description,
  },
};

const trust = [
  { icon: "🔒", title: "Private by design", text: "Calculations, PDFs, and QR/image utilities run in your browser without sending your data to our servers." },
  { icon: "🧾", title: "Transparent formulas", text: "Every tool shows how the answer is calculated, with worked examples you can check by hand." },
  { icon: "⚙️", title: "Clear assumptions", text: "Where a result depends on rates or fees that change, the values are editable and clearly labelled as examples." },
  { icon: "🇮🇳", title: "Built for India", text: "Amounts in rupees, Indian number formatting, GST, UPI QR, land area units, and tools for Amazon India, Flipkart and Meesho sellers." },
  { icon: "📱", title: "Fast and mobile-first", text: "Pre-built pages load quickly and every calculator is designed to be comfortable on a phone." },
  { icon: "🆓", title: "Free, no sign-up", text: "Open a tool and use it. No account, no download and no hidden steps." },
];

const faqs = [
  { q: "Is SmartToolHub India free to use?", a: "Yes. Every tool is free, with no registration or download." },
  { q: "Is my data safe?", a: "The numbers, UPI details, PDFs, and images you enter are processed in your browser and are not sent to our servers. See the Privacy Policy for details on cookies and advertising." },
  { q: "How accurate are the calculators?", a: "They apply standard formulas to the values you enter, and each page explains the method. Results are only as accurate as your inputs, and rates, fees and rules can change." },
  { q: "Which tools are available?", a: "Zakat, GST, profit margin, landing cost & break-even, retail math (sell-through, WOS, GMROI, OTB), JPG/PNG to PDF converter, Indian land area converter, unit price comparison, bill split, UPI & QR code generator, JPEG & image resizer, discount, percentage, age, Amazon fee, Flipkart fee and Meesho profit calculators." },
  { q: "Why do some calculators have default values I can edit?", a: "Marketplace fees, retail planning targets, land units and tax rates differ by product/location and change over time. The defaults are examples, so replace them with the figures from your own account, plan, invoice or official notification." },
  { q: "Are the results tax, financial or religious advice?", a: "No. They are estimates for general information. For tax filings, financial decisions or religious rulings, consult a Chartered Accountant, financial adviser or qualified scholar." },
];

export default function Home() {
  const index = tools.map(({ slug, name, description, keywords }) => ({ slug, name, description, keywords }));
  const quickLinks = popularTools().slice(0, 5);

  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-800 to-blue-600 px-4 py-9 text-white sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center lg:col-span-7 lg:mx-0 lg:max-w-none lg:items-start lg:text-left">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-100 ring-1 ring-white/20 backdrop-blur-xs">
              <span aria-hidden>🇮🇳</span>
              <span>{tools.length} Free Indian Tools</span>
              <span className="text-blue-300">•</span>
              <span>100% Browser-Private</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.7rem]">
              {site.tagline}
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-blue-100/95 sm:text-base lg:text-lg">
              {site.description}
            </p>

            <div className="mt-6 w-full max-w-xl">
              <ToolSearch items={index} />
            </div>

            <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="text-xs font-semibold text-blue-200">Quick picks:</span>
              {quickLinks.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="inline-flex min-h-[34px] items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white hover:text-blue-800"
                >
                  {tool.name.split(" (")[0]}
                </Link>
              ))}
            </div>

            <div className="mt-6 grid w-full max-w-xl grid-cols-3 gap-2.5 rounded-2xl border border-white/15 bg-white/10 p-3 text-left backdrop-blur-xs sm:gap-4 sm:p-4">
              <div>
                <div className="text-lg font-extrabold text-white sm:text-xl">{tools.length}</div>
                <div className="text-[11px] font-medium text-blue-100 sm:text-xs">Free Calculators &amp; Tools</div>
              </div>
              <div className="border-l border-white/15 pl-2.5 sm:pl-4">
                <div className="text-lg font-extrabold text-emerald-300 sm:text-xl">₹0 / Local</div>
                <div className="text-[11px] font-medium text-blue-100 sm:text-xs">No Server File Upload</div>
              </div>
              <div className="border-l border-white/15 pl-2.5 sm:pl-4">
                <div className="text-lg font-extrabold text-amber-300 sm:text-xl">No Sign-Up</div>
                <div className="text-[11px] font-medium text-blue-100 sm:text-xs">Instant Mobile Access</div>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xs sm:p-4">
              <img
                src="/smarttoolhub-hero.svg"
                alt="SmartToolHub India calculators for GST, Zakat, margin, landing cost, retail math, QR codes, and Indian e-commerce sellers"
                className="mx-auto block h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <section className="mt-9 sm:mt-12" aria-labelledby="cats">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="cats" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Browse by Category
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Jump straight to business math, seller fees, browser utilities, or Islamic tools.
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md sm:p-5"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-2xl transition group-hover:bg-blue-100" aria-hidden>
                    {c.icon}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-blue-700 sm:text-base">
                    {c.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {c.description}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center text-xs font-semibold text-blue-700">
                  Explore <span className="ml-1 transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10 sm:mt-12" aria-labelledby="featured">
          <h2 id="featured" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Featured Tools
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Our most-used calculators and utilities for tax, Zakat, landing cost, retail math, PDF/QR tools and marketplace selling.
          </p>
          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {popularTools().map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </section>

        <AdSlot />

        <section className="mt-10 sm:mt-12" aria-labelledby="latest">
          <h2 id="latest" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Latest Tools
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Recently added calculators and browser utilities built for speed and clarity.
          </p>
          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {latestTools().map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </section>

        <section className="mt-12 sm:mt-14" aria-labelledby="trust">
          <h2 id="trust" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Why Trust {site.name}?
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Simple, transparent tools that respect your time and your data.
          </p>
          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {trust.map((t) => (
              <div key={t.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xl" aria-hidden>
                  {t.icon}
                </span>
                <h3 className="mt-3 text-sm font-bold text-slate-900 sm:text-base">{t.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{t.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500 sm:text-sm">
            Our calculators give estimates for general information and are not tax, financial, legal or religious advice. Read our{" "}
            <Link href="/disclaimer" className="underline">Disclaimer</Link> and{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </section>

        <FaqSection faqs={faqs} />
        <HomeSeoContent />
      </div>
      <JsonLd data={websiteSchema()} />
    </main>
  );
}

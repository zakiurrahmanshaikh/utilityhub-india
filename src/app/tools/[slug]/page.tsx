import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ToolCard from "@/components/ToolCard";
import Calculators from "@/components/tools/calculators";
import { guides } from "@/content";
import { faqSchema, toolSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { getCategoryBySlug, getToolBySlug, getToolsByCategory, tools } from "@/lib/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} – Free Online Calculator`,
    description: `${tool.description} Free online calculator by ${site.name}.`,
    keywords: tool.keywords,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: `${site.url}/tools/${tool.slug}`,
      title: `${tool.name} – ${site.name}`,
      description: `${tool.description} Free online calculator by ${site.name}.`,
    },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const category = getCategoryBySlug(tool.category);
  const related = getToolsByCategory(tool.category).filter((t) => t.slug !== tool.slug);
  const Guide = guides[tool.slug];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []),
          { label: tool.name },
        ]}
      />
      <h1 className="mt-2 text-3xl font-bold text-slate-900">{tool.name}</h1>
      <p className="mt-2 text-slate-600">{tool.description}</p>

      <Calculators slug={tool.slug} name={tool.name} />

      {tool.howTo && tool.howTo.length > 0 && (
        <section className="mt-10 rounded-xl border bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">How to Use {tool.name}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
            {tool.howTo.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      <AdSlot />

      {Guide && (
        <section className="mt-10">
          <Guide />
        </section>
      )}

      {tool.faqs && tool.faqs.length > 0 && (
        <>
          <FaqSection faqs={tool.faqs} />
          <JsonLd data={faqSchema(tool.faqs)} />
        </>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">More in {category?.name || "This Category"}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </section>
      )}

      <JsonLd data={toolSchema(tool.name, tool.description, tool.slug)} />
    </main>
  );
}

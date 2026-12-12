import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ToolCard from "@/components/ToolCard";
import { categories, getCategory, toolsInCategory } from "@/lib/tools";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug, category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string; category?: string }> }): Promise<Metadata> {
  const resolved = await params;
  const key = resolved.slug || resolved.category || "";
  const cat = getCategory(key);
  if (!cat) return {};
  return {
    title: `${cat.name} – Free Online Calculators`,
    description: `${cat.description} Free online calculators on ${site.name}.`,
    alternates: { canonical: `/category/${cat.slug}` },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: `${site.url}/category/${cat.slug}`,
      title: `${cat.name} – ${site.name}`,
      description: `${cat.description} Free online calculators on ${site.name}.`,
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug?: string; category?: string }> }) {
  const resolved = await params;
  const key = resolved.slug || resolved.category || "";
  const cat = getCategory(key);
  if (!cat) notFound();
  const list = toolsInCategory(cat.slug);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: cat.name }]} />
      <h1 className="mt-2 text-3xl font-bold text-slate-900">
        {cat.icon} {cat.name}
      </h1>
      <p className="mt-2 text-slate-600">{cat.description}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
    </main>
  );
}

import Link from "next/link";
import { categories, popularTools } from "@/lib/tools";
import { site } from "@/lib/site";

const legal: [string, string][] = [
  ["/about", "About Us"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy Policy"],
  ["/disclaimer", "Disclaimer"],
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t bg-slate-50 text-sm text-slate-600">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-semibold text-slate-800">{site.name}</p>
          <p className="mt-2">Free online calculators, retail math, browser utilities, and seller profit tools for India in rupees (₹).</p>
        </div>
        <nav aria-labelledby="footer-categories">
          <h2 id="footer-categories" className="font-semibold text-slate-800">
            Categories
          </h2>
          <ul className="mt-2 space-y-1.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-slate-900 hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-tools">
          <h2 id="footer-tools" className="font-semibold text-slate-800">
            Popular Tools
          </h2>
          <ul className="mt-2 space-y-1.5">
            {popularTools().slice(0, 6).map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="hover:text-slate-900 hover:underline">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-legal">
          <h2 id="footer-legal" className="font-semibold text-slate-800">
            Company &amp; Legal
          </h2>
          <ul className="mt-2 space-y-1.5">
            {legal.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-slate-900 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500">
          © {year} {site.name}. Calculators and utilities provide estimates for general information and are not tax, financial, legal or religious advice.
        </p>
      </div>
    </footer>
  );
}

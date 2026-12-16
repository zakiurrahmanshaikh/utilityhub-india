import Link from "next/link";
import { categories } from "@/lib/tools";
import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/85 print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:py-3.5">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-1 text-slate-900 transition hover:opacity-90"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-base font-extrabold text-white shadow-sm shadow-blue-700/25">
            ₹
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              {site.brandShort}
            </span>
            <span className="block text-[11px] font-medium text-blue-700">
              India Tools &amp; Math
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 text-sm font-medium text-slate-700 md:flex"
        >
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <span aria-hidden>{cat.icon}</span>
              <span>{cat.name.replace(" Tools", "")}</span>
            </Link>
          ))}
          <Link
            href="/about"
            className="inline-flex min-h-[40px] items-center rounded-lg px-3 py-1.5 transition hover:bg-slate-100 hover:text-slate-900"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="ml-1 inline-flex min-h-[40px] items-center rounded-lg bg-blue-600 px-3.5 py-1.5 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Contact
          </Link>
        </nav>

        <Link
          href="/category/business"
          className="inline-flex min-h-[40px] items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 md:hidden"
        >
          Explore Tools →
        </Link>
      </div>

      {/* Mobile horizontal category strip for 1-tap thumb access */}
      <div className="border-t border-slate-100 bg-slate-50/90 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2 text-xs font-medium">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700 shadow-2xs transition active:scale-[0.98] hover:border-blue-400 hover:text-blue-700"
            >
              <span aria-hidden>{cat.icon}</span>
              <span>{cat.name.replace(" Tools", "")}</span>
            </Link>
          ))}
          <Link
            href="/about"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-600"
          >
            About
          </Link>
        </div>
      </div>
    </header>
  );
}

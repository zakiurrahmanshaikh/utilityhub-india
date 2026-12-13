import Link from "next/link";
import { categories } from "@/lib/tools";
import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-xl font-bold text-blue-700">
          {site.name}
        </Link>
        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="hover:text-blue-700">
              {cat.name}
            </Link>
          ))}
          <Link href="/about" className="hover:text-blue-700">
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-700">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

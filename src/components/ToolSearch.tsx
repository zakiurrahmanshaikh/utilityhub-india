"use client";

import { useState } from "react";
import Link from "next/link";

export interface SearchItem {
  slug: string;
  name: string;
  description: string;
  keywords: string[];
}

export default function ToolSearch({ items }: { items: SearchItem[] }) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  const matches = trimmed
    ? items.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmed) ||
          item.description.toLowerCase().includes(trimmed) ||
          item.keywords.some((k) => k.toLowerCase().includes(trimmed))
      )
    : [];

  return (
    <div className="relative text-slate-900">
      <div className="flex items-center overflow-hidden rounded-2xl bg-white p-1 shadow-lg ring-1 ring-black/5">
        <span className="pl-3.5 text-base text-slate-400" aria-hidden>
          🔍
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search GST, Zakat, PDF, Land, WOS, QR..."
          aria-label="Search calculators and tools"
          className="min-h-[44px] w-full bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none sm:text-base"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="mr-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            Clear
          </button>
        )}
      </div>
      {trimmed && (
        <div className="absolute left-0 right-0 z-30 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
          {matches.length > 0 ? (
            matches.slice(0, 7).map((m) => (
              <Link
                key={m.slug}
                href={`/tools/${m.slug}`}
                className="block rounded-xl px-3.5 py-2.5 text-left transition hover:bg-blue-50"
              >
                <div className="text-sm font-bold text-slate-900">{m.name}</div>
                <div className="mt-0.5 line-clamp-2 text-xs text-slate-600">{m.description}</div>
              </Link>
            ))
          ) : (
            <div className="px-3.5 py-3 text-sm text-slate-500">
              No matching tools found for &ldquo;{query.trim()}&rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

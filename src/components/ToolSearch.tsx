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
      <div className="flex overflow-hidden rounded-xl bg-white shadow-sm">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools, e.g. GST, EMI, Zakat, QR, JPEG, WOS..."
          aria-label="Search calculators and tools"
          className="w-full px-4 py-3 text-sm outline-none sm:text-base"
        />
      </div>
      {trimmed && (
        <div className="absolute z-20 mt-2 w-full rounded-xl border bg-white p-2 shadow-lg">
          {matches.length > 0 ? (
            matches.slice(0, 6).map((m) => (
              <Link
                key={m.slug}
                href={`/tools/${m.slug}`}
                className="block rounded-lg px-3 py-2 text-left hover:bg-blue-50"
              >
                <div className="font-medium text-slate-900">{m.name}</div>
                <div className="text-xs text-slate-600">{m.description}</div>
              </Link>
            ))
          ) : (
            <div className="px-3 py-2 text-sm text-slate-500">No matching tools found.</div>
          )}
        </div>
      )}
    </div>
  );
}

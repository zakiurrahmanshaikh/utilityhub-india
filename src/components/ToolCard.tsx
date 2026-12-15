import Link from "next/link";
import type { ToolItem } from "@/lib/tools";

const badgeMap: Record<string, { label: string; style: string }> = {
  business: { label: "Business & Retail", style: "bg-blue-50 text-blue-700 ring-blue-600/15" },
  ecommerce: { label: "Seller Profit", style: "bg-amber-50 text-amber-800 ring-amber-600/20" },
  "daily-utility": { label: "Browser Utility", style: "bg-emerald-50 text-emerald-700 ring-emerald-600/15" },
  islamic: { label: "Islamic Finance", style: "bg-indigo-50 text-indigo-700 ring-indigo-600/15" },
};

export default function ToolCard({ tool }: { tool: ToolItem }) {
  const badge = badgeMap[tool.category] || {
    label: "Calculator",
    style: "bg-slate-100 text-slate-700 ring-slate-500/15",
  };

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition duration-150 hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md sm:p-5"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${badge.style}`}
          >
            {badge.label}
          </span>
          {tool.latest && (
            <span className="rounded-full bg-emerald-600/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              New
            </span>
          )}
        </div>
        <h3 className="mt-3 text-base font-bold text-slate-900 transition group-hover:text-blue-700">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tool.description}</p>
      </div>
      <div className="mt-4 flex items-center text-xs font-semibold text-blue-700">
        <span>Open tool</span>
        <span className="ml-1 transition-transform group-hover:translate-x-1" aria-hidden>
          →
        </span>
      </div>
    </Link>
  );
}

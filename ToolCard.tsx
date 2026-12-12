import Link from "next/link";
import type { ToolItem } from "@/lib/tools";

export default function ToolCard({ tool }: { tool: ToolItem }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="block rounded-xl border bg-white p-4 transition hover:border-blue-500 hover:shadow-sm"
    >
      <h3 className="font-semibold text-slate-900">{tool.name}</h3>
      <p className="mt-1 text-sm text-slate-600">{tool.description}</p>
    </Link>
  );
}

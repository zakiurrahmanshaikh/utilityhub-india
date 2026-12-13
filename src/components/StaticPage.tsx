import Link from "next/link";
import { site } from "@/lib/site";

export default function StaticPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        ← Back to {site.name}
      </Link>
      <h1 className="mt-3 text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-4 leading-7 text-slate-700">{description}</p>
    </main>
  );
}

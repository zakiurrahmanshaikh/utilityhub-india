import { site } from "@/lib/site";

export default function HomeSeoContent() {
  return (
    <section className="mt-12 rounded-xl border bg-slate-50 p-6 text-slate-700">
      <h2 className="text-xl font-semibold text-slate-900">About {site.name}</h2>
      <p className="mt-2 text-sm leading-6">
        {site.name} ({site.url}) provides browser-based calculators tailored for Indian users,
        small businesses, and online marketplace sellers. Run quick estimates in Indian Rupees (₹)
        without sign-ups or data uploads.
      </p>
    </section>
  );
}

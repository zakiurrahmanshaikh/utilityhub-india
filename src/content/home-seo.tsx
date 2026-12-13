import Link from "next/link";
import { site } from "@/lib/site";

export default function HomeSeoContent() {
  return (
    <section className="mt-12 rounded-xl border bg-slate-50 p-6 text-slate-700">
      <h2 className="text-xl font-semibold text-slate-900">About {site.name}</h2>
      <p className="mt-2 text-sm leading-6">
        {site.name} ({site.url}) provides free, instant, browser-based calculators tailored for India in Indian Rupees (₹)—covering{" "}
        <Link href="/tools/gst-calculator" className="text-blue-700 underline">GST</Link>,{" "}
        <Link href="/tools/zakat-calculator" className="text-blue-700 underline">Zakat</Link>,{" "}
        <Link href="/tools/profit-margin-calculator" className="text-blue-700 underline">profit margin</Link>,{" "}
        <Link href="/tools/retail-merchandise-math-calculator" className="text-blue-700 underline">retail math (sell-through, WOS, GMROI, OTB)</Link>,{" "}
        <Link href="/tools/discount-calculator" className="text-blue-700 underline">discounts</Link>,{" "}
        <Link href="/tools/amazon-india-fee-calculator" className="text-blue-700 underline">Amazon India fees</Link>,{" "}
        <Link href="/tools/flipkart-fee-calculator" className="text-blue-700 underline">Flipkart seller fees</Link>,{" "}
        <Link href="/tools/meesho-profit-calculator" className="text-blue-700 underline">Meesho profit</Link>,{" "}
        <Link href="/tools/percentage-calculator" className="text-blue-700 underline">percentages</Link>, and{" "}
        <Link href="/tools/age-calculator" className="text-blue-700 underline">age</Link>.
      </p>
    </section>
  );
}

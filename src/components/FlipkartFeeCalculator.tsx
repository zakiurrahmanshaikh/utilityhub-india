"use client";

import { useState } from "react";

type FieldKey = "price" | "cost" | "commission" | "collection" | "fixed" | "shipping" | "gst" | "returns";

const fields: { key: FieldKey; label: string }[] = [
  { key: "price", label: "Selling price (₹)" },
  { key: "cost", label: "Product cost (₹)" },
  { key: "commission", label: "Commission fee (%)" },
  { key: "collection", label: "Collection fee (%)" },
  { key: "fixed", label: "Fixed fee (₹)" },
  { key: "shipping", label: "Shipping fee (₹)" },
  { key: "gst", label: "GST on fees (%)" },
  { key: "returns", label: "Return rate (%)" },
];

const defaults: Record<FieldKey, string> = {
  price: "1000",
  cost: "450",
  commission: "8",
  collection: "2",
  fixed: "10",
  shipping: "60",
  gst: "18",
  returns: "10",
};

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num = (s: string): number => {
  const x = parseFloat(s);
  return Number.isFinite(x) && x > 0 ? x : 0;
};
const pct = (x: number): string => `${x.toLocaleString("en-IN", { maximumFractionDigits: 2 })}%`;

export default function FlipkartFeeCalculator({ name }: { name: string }) {
  const [v, setV] = useState<Record<FieldKey, string>>(defaults);

  const price = num(v.price);
  const cost = num(v.cost);
  const gstRate = num(v.gst) / 100;
  const returnRate = Math.min(num(v.returns), 100) / 100;
  const fixed = num(v.fixed);
  const shipping = num(v.shipping);

  const commission = (price * num(v.commission)) / 100;
  const collection = (price * num(v.collection)) / 100;
  const feesBeforeGst = commission + collection + fixed + shipping;
  const gstOnFees = feesBeforeGst * gstRate;
  const totalFees = feesBeforeGst + gstOnFees;
  const payout = price - totalFees;
  const profit = payout - cost;
  const returnLoss = (fixed + shipping) * (1 + gstRate);
  const expected = (1 - returnRate) * profit - returnRate * returnLoss;
  const margin = price > 0 ? (expected / price) * 100 : 0;
  const percentFees = ((num(v.commission) + num(v.collection)) / 100) * (1 + gstRate);
  const breakEvenPrice = percentFees < 1 ? (cost + (fixed + shipping) * (1 + gstRate)) / (1 - percentFees) : 0;
  const breakEvenReturn = profit > 0 ? (profit / (profit + returnLoss)) * 100 : 0;

  const rows: [string, string][] = [
    ["Commission fee", inr.format(commission)],
    ["Collection fee", inr.format(collection)],
    ["Fixed fee", inr.format(fixed)],
    ["Shipping fee", inr.format(shipping)],
    ["GST on fees", inr.format(gstOnFees)],
    ["Total Flipkart fees", inr.format(totalFees)],
    ["Profit per delivered order", inr.format(profit)],
    ["Loss per returned order", inr.format(returnLoss)],
    ["Profit margin after returns", pct(margin)],
    ["Break-even selling price", breakEvenPrice > 0 ? inr.format(breakEvenPrice) : "—"],
    ["Break-even return rate", breakEvenReturn > 0 ? pct(breakEvenReturn) : "—"],
  ];

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <p className="mt-1 text-sm text-slate-600">
        Default fees are examples. Replace them with the figures from your Flipkart Seller Hub fee preview.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((f) => (
          <label key={f.key} className="block text-sm font-medium text-slate-700">
            {f.label}
            <input
              type="number"
              inputMode="decimal"
              min={0}
              value={v[f.key]}
              onChange={(e) => setV({ ...v, [f.key]: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
            />
          </label>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Net payout per delivered order</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{price > 0 ? inr.format(payout) : "—"}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Expected profit per order (after returns)</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{price > 0 ? inr.format(expected) : "—"}</div>
        </div>
      </div>

      <dl className="mt-4 divide-y rounded-lg border text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3 px-4 py-2">
            <dt className="text-slate-600">{label}</dt>
            <dd className="text-right font-medium text-slate-900">{price > 0 ? value : "—"}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-xs text-slate-500">
        Estimates only, not tax, financial, legal or religious advice. Each returned order is assumed to lose the fixed and
        shipping fees plus GST. Actual fees, return charges and deductions depend on your category, price and Flipkart’s current terms.
      </p>
    </div>
  );
}

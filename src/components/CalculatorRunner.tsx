"use client";

import { useState } from "react";

export default function CalculatorRunner({ slug, name }: { slug: string; name: string }) {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState(slug === "zakat-calculator" ? "2.5" : "18");
  const [cost, setCost] = useState("600");
  const [feePercent, setFeePercent] = useState("15");

  const numAmount = parseFloat(amount) || 0;
  const numRate = parseFloat(rate) || 0;
  const numCost = parseFloat(cost) || 0;
  const numFee = parseFloat(feePercent) || 0;

  const isSellerOrMargin =
    slug.includes("fee") || slug.includes("profit") || slug.includes("margin");

  const taxOrZakatAmount = (numAmount * numRate) / 100;
  const feeDeduction = (numAmount * numFee) / 100;
  const netPayout = numAmount - feeDeduction - numCost;

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>

      {isSellerOrMargin ? (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <label className="block text-sm font-medium text-slate-700">
              Selling / Order Price (₹)
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Product / Sourcing Cost (₹)
              <input
                type="number"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Marketplace / Fee (%)
              <input
                type="number"
                value={feePercent}
                onChange={(e) => setFeePercent(e.target.value)}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
              />
            </label>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <div className="text-xs text-slate-600">Estimated Fee Deduction</div>
              <div className="mt-1 text-xl font-bold text-slate-800">₹{feeDeduction.toFixed(2)}</div>
            </div>
            <div className="rounded-lg bg-blue-50 p-4">
              <div className="text-xs text-slate-600">Estimated Net Profit / Payout</div>
              <div className="mt-1 text-2xl font-bold text-blue-800">₹{netPayout.toFixed(2)}</div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Amount (₹)
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Rate (%)
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
              />
            </label>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <div className="text-xs text-slate-600">Calculated Rate Amount</div>
              <div className="mt-1 text-xl font-bold text-slate-800">₹{taxOrZakatAmount.toFixed(2)}</div>
            </div>
            <div className="rounded-lg bg-blue-50 p-4">
              <div className="text-xs text-slate-600">Total Amount</div>
              <div className="mt-1 text-2xl font-bold text-blue-800">
                ₹{(numAmount + taxOrZakatAmount).toFixed(2)}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

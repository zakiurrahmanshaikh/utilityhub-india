"use client";

import { useState } from "react";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function GstInvoiceBuilder({ name }: { name: string }) {
  const [sellerName, setSellerName] = useState("SmartToolHub Traders");
  const [sellerGstin, setSellerGstin] = useState("27AABCS1429B1Z5");
  const [buyerName, setBuyerName] = useState("Customer / Client");
  const [itemTitle, setItemTitle] = useState("Wholesale Goods / Service");
  const [qtyStr, setQtyStr] = useState("10");
  const [rateStr, setRateStr] = useState("1200");
  const [gstPctStr, setGstPctStr] = useState("18");
  const [intraState, setIntraState] = useState(true);

  const qty = Math.max(1, parseFloat(qtyStr) || 1);
  const unitRate = Math.max(0, parseFloat(rateStr) || 0);
  const gstPct = Math.max(0, parseFloat(gstPctStr) || 0);

  const taxableAmount = qty * unitRate;
  const gstAmount = (taxableAmount * gstPct) / 100;
  const grandTotal = taxableAmount + gstAmount;
  const halfGst = gstAmount / 2;

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{name}</h2>
          <p className="text-xs text-slate-600 sm:text-sm">
            Build a clean GST invoice summary in ₹ with CGST/SGST or IGST and print/save as PDF from your browser.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[40px] items-center rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 print:hidden"
        >
          Print / Save PDF
        </button>
      </div>

      <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 print:hidden">
        <label className="block text-xs font-semibold text-slate-700">
          Business / Seller Name
          <input type="text" value={sellerName} onChange={(e) => setSellerName(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-sm text-slate-900" />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Seller GSTIN (Optional)
          <input type="text" value={sellerGstin} onChange={(e) => setSellerGstin(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-sm text-slate-900" />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Buyer / Client Name
          <input type="text" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-sm text-slate-900" />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Item / Service Description
          <input type="text" value={itemTitle} onChange={(e) => setItemTitle(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-sm text-slate-900" />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Quantity &amp; Rate / Unit (₹)
          <div className="mt-1 flex gap-2">
            <input type="number" min={1} value={qtyStr} onChange={(e) => setQtyStr(e.target.value)} className="min-h-[40px] w-1/2 rounded-xl border px-2.5 py-1.5 text-sm text-slate-900" />
            <input type="number" min={0} value={rateStr} onChange={(e) => setRateStr(e.target.value)} className="min-h-[40px] w-1/2 rounded-xl border px-2.5 py-1.5 text-sm text-slate-900" />
          </div>
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          GST Rate (%) &amp; Supply Type
          <div className="mt-1 flex gap-2">
            <input type="number" min={0} value={gstPctStr} onChange={(e) => setGstPctStr(e.target.value)} className="min-h-[40px] w-1/2 rounded-xl border px-2.5 py-1.5 text-sm text-slate-900" />
            <select
              value={intraState ? "intra" : "inter"}
              onChange={(e) => setIntraState(e.target.value === "intra")}
              className="min-h-[40px] w-1/2 rounded-xl border px-2 py-1.5 text-xs font-medium text-slate-900"
            >
              <option value="intra">CGST + SGST</option>
              <option value="inter">IGST</option>
            </select>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["0", "3", "5", "18", "40"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setGstPctStr(s)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  gstPctStr === s
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400"
                }`}
              >
                {s}%
              </button>
            ))}
          </div>
        </label>
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap justify-between gap-2 border-b border-slate-200 pb-3 text-xs sm:text-sm">
          <div>
            <div className="font-bold text-slate-900">{sellerName || "Seller"}</div>
            {sellerGstin && <div className="text-slate-600">GSTIN: {sellerGstin}</div>}
          </div>
          <div className="sm:text-right">
            <div className="text-slate-500">Billed To:</div>
            <div className="font-semibold text-slate-900">{buyerName || "Customer"}</div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="font-medium text-slate-800">
            {itemTitle || "Item"} ({qty} × {inr.format(unitRate)})
          </div>
          <div className="font-bold text-slate-900">{inr.format(taxableAmount)}</div>
        </div>

        <dl className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs sm:text-sm">
          {intraState ? (
            <>
              <div className="flex justify-between"><dt className="text-slate-600">CGST ({(gstPct / 2).toFixed(2)}%)</dt><dd className="font-medium text-slate-900">{inr.format(halfGst)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-600">SGST ({(gstPct / 2).toFixed(2)}%)</dt><dd className="font-medium text-slate-900">{inr.format(halfGst)}</dd></div>
            </>
          ) : (
            <div className="flex justify-between"><dt className="text-slate-600">IGST ({gstPct.toFixed(2)}%)</dt><dd className="font-medium text-slate-900">{inr.format(gstAmount)}</dd></div>
          )}
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-blue-900">
            <dt>Invoice Grand Total</dt>
            <dd>{inr.format(grandTotal)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

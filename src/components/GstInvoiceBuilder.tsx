"use client";

import { useState } from "react";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function GstInvoiceBuilder({ name }: { name: string }) {
  const [invoiceNo, setInvoiceNo] = useState("INV-001");
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [sellerName, setSellerName] = useState("ABC CORP");
  const [sellerGstin, setSellerGstin] = useState("27AABCS1429B1Z5");
  const [buyerName, setBuyerName] = useState("ALPHA");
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
  const halfRate = gstPct / 2;
  const halfGst = gstAmount / 2;

  const handlePrintInvoiceOnly = () => {
    const body = document.body;
    const cleanup = () => {
      body.classList.remove("printing-invoice");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    body.classList.add("printing-invoice");
    window.print();
    window.setTimeout(cleanup, 1500);
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{name}</h2>
          <p className="text-xs text-slate-600 sm:text-sm">
            Print or save as PDF to export strictly the invoice sheet without headers, navigation, guides, or extra page text.
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrintInvoiceOnly}
          className="inline-flex min-h-[40px] items-center rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
        >
          Print Invoice Only
        </button>
      </div>

      <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-xs font-semibold text-slate-700">
          Invoice Number
          <input type="text" value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-sm text-slate-900" />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Invoice Date
          <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-sm text-slate-900" />
        </label>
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
        <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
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
        <label className="block text-xs font-semibold text-slate-700 sm:col-span-2">
          Total GST Rate (%) &amp; Supply Type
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

      {/* ONLY THIS BLOCK IS PRINTED */}
      <div
        id="invoice-print-sheet"
        className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-300 pb-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">TAX INVOICE</div>
            <div className="mt-1 text-lg font-extrabold text-slate-900">{sellerName || "Seller"}</div>
            {sellerGstin && <div className="text-xs text-slate-700">GSTIN: {sellerGstin}</div>}
          </div>
          <div className="text-xs text-slate-700 sm:text-right">
            <div><span className="font-semibold text-slate-900">Invoice #:</span> {invoiceNo || "INV-001"}</div>
            <div className="mt-0.5"><span className="font-semibold text-slate-900">Date:</span> {invoiceDate}</div>
            <div className="mt-1"><span className="font-semibold text-slate-900">Billed To:</span> {buyerName || "Customer"}</div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="font-semibold text-slate-900">
            {itemTitle || "Item"} <span className="font-normal text-slate-600">({qty} × {inr.format(unitRate)})</span>
          </div>
          <div className="font-bold text-slate-900">{inr.format(taxableAmount)}</div>
        </div>

        <dl className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs sm:text-sm">
          {intraState ? (
            <>
              <div className="flex justify-between">
                <dt className="text-slate-700">CGST ({halfRate.toFixed(2)}% of {gstPct}% total)</dt>
                <dd className="font-medium text-slate-900">{inr.format(halfGst)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-700">SGST ({halfRate.toFixed(2)}% of {gstPct}% total)</dt>
                <dd className="font-medium text-slate-900">{inr.format(halfGst)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-700">Total GST ({gstPct.toFixed(2)}%)</dt>
                <dd className="font-semibold text-slate-900">{inr.format(gstAmount)}</dd>
              </div>
            </>
          ) : (
            <div className="flex justify-between">
              <dt className="text-slate-700">IGST ({gstPct.toFixed(2)}%)</dt>
              <dd className="font-medium text-slate-900">{inr.format(gstAmount)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-slate-300 pt-2.5 text-base font-extrabold text-slate-900">
            <dt>Grand Total</dt>
            <dd>{inr.format(grandTotal)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

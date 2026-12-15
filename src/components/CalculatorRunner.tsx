"use client";

import { useState } from "react";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const pNum = (s: string): number => {
  const n = parseFloat(s);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

function EmiCalc({ name }: { name: string }) {
  const [principal, setPrincipal] = useState("1000000");
  const [annualRate, setAnnualRate] = useState("10.5");
  const [months, setMonths] = useState("36");

  const p = pNum(principal);
  const r = Math.max(0, parseFloat(annualRate) || 0) / 12 / 100;
  const n = Math.max(1, Math.round(parseFloat(months) || 1));

  const emi =
    p > 0
      ? r > 0
        ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
        : p / n
      : 0;
  const totalPayment = emi * n;
  const totalInterest = Math.max(0, totalPayment - p);

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700">
          Loan Amount (₹)
          <input type="number" min={0} value={principal} onChange={(e) => setPrincipal(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Annual Interest Rate (% p.a.)
          <input type="number" step="0.1" min={0} value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Tenure (Months)
          <input type="number" min={1} max={480} value={months} onChange={(e) => setMonths(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[
          ["12", "1 Yr"],
          ["24", "2 Yrs"],
          ["36", "3 Yrs"],
          ["60", "5 Yrs"],
          ["120", "10 Yrs"],
        ].map(([mVal, label]) => (
          <button
            key={mVal}
            type="button"
            onClick={() => setMonths(mVal)}
            className="rounded-md border px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-500"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Monthly EMI</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{inr.format(emi)}</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Total Interest</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(totalInterest)}</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Total Payment</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(totalPayment)}</div>
        </div>
      </div>
    </div>
  );
}

function GstCalc({ name }: { name: string }) {
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("18");

  const amt = pNum(amount);
  const r = Math.max(0, parseFloat(rate) || 0);

  const base = mode === "exclusive" ? amt : r > -100 ? amt / (1 + r / 100) : 0;
  const gst = mode === "exclusive" ? (base * r) / 100 : amt - base;
  const total = mode === "exclusive" ? base + gst : amt;
  const halfGst = gst / 2;

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setMode("exclusive")}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
            mode === "exclusive" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          GST Exclusive (Add GST)
        </button>
        <button
          type="button"
          onClick={() => setMode("inclusive")}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
            mode === "inclusive" ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          GST Inclusive (Extract GST)
        </button>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          {mode === "exclusive" ? "Base Amount (₹)" : "Total Amount incl. GST (₹)"}
          <input
            type="number"
            inputMode="decimal"
            min={0}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          GST Rate (%)
          <input
            type="number"
            inputMode="decimal"
            min={0}
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["5", "12", "18", "28"].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setRate(preset)}
            className="rounded-md border px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-500"
          >
            {preset}%
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Total GST Amount</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(gst)}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Net Total Amount</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{inr.format(total)}</div>
        </div>
      </div>
      <dl className="mt-4 divide-y rounded-lg border text-sm">
        <div className="flex justify-between px-4 py-2">
          <dt className="text-slate-600">Base Value (Ex-GST)</dt>
          <dd className="font-medium text-slate-900">{inr.format(base)}</dd>
        </div>
        <div className="flex justify-between px-4 py-2">
          <dt className="text-slate-600">CGST ({(r / 2).toFixed(2)}%)</dt>
          <dd className="font-medium text-slate-900">{inr.format(halfGst)}</dd>
        </div>
        <div className="flex justify-between px-4 py-2">
          <dt className="text-slate-600">SGST ({(r / 2).toFixed(2)}%)</dt>
          <dd className="font-medium text-slate-900">{inr.format(halfGst)}</dd>
        </div>
      </dl>
    </div>
  );
}

function ZakatCalc({ name }: { name: string }) {
  const [cash, setCash] = useState("150000");
  const [goldSilver, setGoldSilver] = useState("200000");
  const [businessStock, setBusinessStock] = useState("100000");
  const [liabilities, setLiabilities] = useState("25000");
  const [nisab, setNisab] = useState("85000");

  const totalAssets = pNum(cash) + pNum(goldSilver) + pNum(businessStock);
  const netWealth = Math.max(0, totalAssets - pNum(liabilities));
  const nisabVal = pNum(nisab);
  const eligible = netWealth >= nisabVal;
  const zakatDue = eligible ? netWealth * 0.025 : 0;

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700">
          Cash &amp; Bank Savings (₹)
          <input type="number" min={0} value={cash} onChange={(e) => setCash(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Gold, Silver &amp; Investments (₹)
          <input type="number" min={0} value={goldSilver} onChange={(e) => setGoldSilver(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Business Stock / Receivables (₹)
          <input type="number" min={0} value={businessStock} onChange={(e) => setBusinessStock(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Short-Term Debts / Liabilities (₹)
          <input type="number" min={0} value={liabilities} onChange={(e) => setLiabilities(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Nisab Threshold (₹)
          <input type="number" min={0} value={nisab} onChange={(e) => setNisab(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Net Zakatable Wealth</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(netWealth)}</div>
          <div className="mt-1 text-xs text-slate-500">{eligible ? "Meets or exceeds Nisab" : "Below Nisab threshold"}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Annual Zakat Payable (2.5%)</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{inr.format(zakatDue)}</div>
        </div>
      </div>
    </div>
  );
}

function MarginCalc({ name }: { name: string }) {
  const [cost, setCost] = useState("600");
  const [price, setPrice] = useState("1000");
  const [targetMargin, setTargetMargin] = useState("35");

  const c = pNum(cost);
  const p = pNum(price);
  const tm = Math.min(99, Math.max(0, parseFloat(targetMargin) || 0));

  const profit = p - c;
  const marginPct = p > 0 ? (profit / p) * 100 : 0;
  const markupPct = c > 0 ? (profit / c) * 100 : 0;
  const recommendedPrice = c / (1 - tm / 100);

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700">
          Cost Price (₹)
          <input type="number" min={0} value={cost} onChange={(e) => setCost(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Selling Price (₹)
          <input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Target Margin (%)
          <input type="number" min={0} max={99} value={targetMargin} onChange={(e) => setTargetMargin(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Gross Profit (₹)</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(profit)}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Gross Margin %</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{marginPct.toFixed(2)}%</div>
        </div>
      </div>
      <dl className="mt-4 divide-y rounded-lg border text-sm">
        <div className="flex justify-between px-4 py-2">
          <dt className="text-slate-600">Markup % on Cost</dt>
          <dd className="font-medium text-slate-900">{markupPct.toFixed(2)}%</dd>
        </div>
        <div className="flex justify-between px-4 py-2">
          <dt className="text-slate-600">Selling Price for {tm}% Margin</dt>
          <dd className="font-medium text-slate-900">{inr.format(recommendedPrice)}</dd>
        </div>
      </dl>
    </div>
  );
}

function RetailMathCalc({ name }: { name: string }) {
  const [soldUnits, setSoldUnits] = useState("120");
  const [closingUnits, setClosingUnits] = useState("180");
  const [weeklySales, setWeeklySales] = useState("45");
  const [grossMarginAmt, setGrossMarginAmt] = useState("90000");
  const [avgStockCost, setAvgStockCost] = useState("150000");
  const [plannedSales, setPlannedSales] = useState("250000");
  const [plannedMarkdowns, setPlannedMarkdowns] = useState("15000");
  const [targetEndingStock, setTargetEndingStock] = useState("180000");
  const [committedStock, setCommittedStock] = useState("120000");

  const sold = pNum(soldUnits);
  const closing = pNum(closingUnits);
  const wkSales = pNum(weeklySales);
  const gmAmt = pNum(grossMarginAmt);
  const avgInv = pNum(avgStockCost);

  const sellThrough = sold + closing > 0 ? (sold / (sold + closing)) * 100 : 0;
  const wos = wkSales > 0 ? closing / wkSales : 0;
  const gmroi = avgInv > 0 ? gmAmt / avgInv : 0;
  const otb = pNum(plannedSales) + pNum(plannedMarkdowns) + pNum(targetEndingStock) - pNum(committedStock);

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700">
          Units Sold (Period)
          <input type="number" min={0} value={soldUnits} onChange={(e) => setSoldUnits(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Closing Stock (Units)
          <input type="number" min={0} value={closingUnits} onChange={(e) => setClosingUnits(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Avg Weekly Sales (Units)
          <input type="number" min={0} value={weeklySales} onChange={(e) => setWeeklySales(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Gross Margin ₹ (Period)
          <input type="number" min={0} value={grossMarginAmt} onChange={(e) => setGrossMarginAmt(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Avg Inventory Cost (₹)
          <input type="number" min={0} value={avgStockCost} onChange={(e) => setAvgStockCost(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Planned Sales (₹)
          <input type="number" min={0} value={plannedSales} onChange={(e) => setPlannedSales(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Planned Markdowns (₹)
          <input type="number" min={0} value={plannedMarkdowns} onChange={(e) => setPlannedMarkdowns(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Target Ending Stock (₹)
          <input type="number" min={0} value={targetEndingStock} onChange={(e) => setTargetEndingStock(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          On-Hand + On-Order Stock (₹)
          <input type="number" min={0} value={committedStock} onChange={(e) => setCommittedStock(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Sell-Through %</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{sellThrough.toFixed(2)}%</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Weeks of Supply (WOS)</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{wkSales > 0 ? `${wos.toFixed(1)} wks` : "—"}</div>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">GMROI (₹ Return / ₹ Stock)</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{avgInv > 0 ? `${gmroi.toFixed(2)}x` : "—"}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Open-to-Buy (OTB)</div>
          <div className="mt-1 text-xl font-bold text-blue-800">{inr.format(otb)}</div>
        </div>
      </div>
    </div>
  );
}

function DiscountCalc({ name }: { name: string }) {
  const [mrp, setMrp] = useState("1999");
  const [disc1, setDisc1] = useState("20");
  const [disc2, setDisc2] = useState("10");

  const base = pNum(mrp);
  const d1 = Math.min(100, Math.max(0, parseFloat(disc1) || 0));
  const d2 = Math.min(100, Math.max(0, parseFloat(disc2) || 0));

  const afterFirst = base * (1 - d1 / 100);
  const finalPrice = afterFirst * (1 - d2 / 100);
  const saved = base - finalPrice;
  const effPct = base > 0 ? (saved / base) * 100 : 0;

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700">
          Original MRP (₹)
          <input type="number" min={0} value={mrp} onChange={(e) => setMrp(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Discount 1 (%)
          <input type="number" min={0} max={100} value={disc1} onChange={(e) => setDisc1(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Extra / Coupon Discount (%)
          <input type="number" min={0} max={100} value={disc2} onChange={(e) => setDisc2(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Total Savings ({effPct.toFixed(2)}%)</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(saved)}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Final Payable Price</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{inr.format(finalPrice)}</div>
        </div>
      </div>
    </div>
  );
}

function PercentageCalc({ name }: { name: string }) {
  const [aStr, setAStr] = useState("250");
  const [bStr, setBStr] = useState("1200");

  const a = parseFloat(aStr) || 0;
  const b = parseFloat(bStr) || 0;

  const aPctOfB = (a * b) / 100;
  const aIsWhatPctOfB = b !== 0 ? (a / b) * 100 : 0;
  const pctChange = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : 0;

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Value A
          <input type="number" value={aStr} onChange={(e) => setAStr(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Value B
          <input type="number" value={bStr} onChange={(e) => setBStr(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <dl className="mt-5 divide-y rounded-lg border text-sm">
        <div className="flex justify-between px-4 py-2.5">
          <dt className="text-slate-600">{a}% of {b}</dt>
          <dd className="font-semibold text-slate-900">{aPctOfB.toLocaleString("en-IN", { maximumFractionDigits: 4 })}</dd>
        </div>
        <div className="flex justify-between px-4 py-2.5">
          <dt className="text-slate-600">{a} as a % of {b}</dt>
          <dd className="font-semibold text-slate-900">{aIsWhatPctOfB.toLocaleString("en-IN", { maximumFractionDigits: 2 })}%</dd>
        </div>
        <div className="flex justify-between px-4 py-2.5">
          <dt className="text-slate-600">Change from {a} to {b}</dt>
          <dd className="font-semibold text-blue-800">{pctChange >= 0 ? "+" : ""}{pctChange.toLocaleString("en-IN", { maximumFractionDigits: 2 })}%</dd>
        </div>
      </dl>
    </div>
  );
}

function AgeCalc({ name }: { name: string }) {
  const [dob, setDob] = useState("1995-05-15");
  const [asOf, setAsOf] = useState(() => new Date().toISOString().slice(0, 10));

  const d1 = new Date(dob + "T00:00:00");
  const d2 = new Date(asOf + "T00:00:00");
  const valid = !Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime()) && d2 >= d1;

  let years = 0, months = 0, days = 0, totalDays = 0;
  if (valid) {
    totalDays = Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    years = d2.getFullYear() - d1.getFullYear();
    months = d2.getMonth() - d1.getMonth();
    days = d2.getDate() - d1.getDate();
    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
  }

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Date of Birth
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Calculate Age As Of
          <input type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Exact Age</div>
          <div className="mt-1 text-xl font-bold text-blue-800">
            {valid ? `${years} Years, ${months} Months, ${days} Days` : "Select valid dates"}
          </div>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Total Days</div>
          <div className="mt-1 text-xl font-bold text-slate-800">
            {valid ? totalDays.toLocaleString("en-IN") : "—"}
          </div>
        </div>
      </div>
    </div>
  );
}

function AmazonFeeCalc({ name }: { name: string }) {
  const [price, setPrice] = useState("1000");
  const [cost, setCost] = useState("450");
  const [referralPct, setReferralPct] = useState("12");
  const [closingFee, setClosingFee] = useState("25");
  const [shippingFee, setShippingFee] = useState("65");
  const [gstPct, setGstPct] = useState("18");

  const p = pNum(price);
  const c = pNum(cost);
  const refAmt = (p * pNum(referralPct)) / 100;
  const cloAmt = pNum(closingFee);
  const shipAmt = pNum(shippingFee);
  const feesExGst = refAmt + cloAmt + shipAmt;
  const gstOnFees = (feesExGst * pNum(gstPct)) / 100;
  const totalFees = feesExGst + gstOnFees;
  const payout = p - totalFees;
  const netProfit = payout - c;

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700">
          Selling Price (₹)
          <input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Product Cost (₹)
          <input type="number" min={0} value={cost} onChange={(e) => setCost(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Referral Fee (%)
          <input type="number" min={0} value={referralPct} onChange={(e) => setReferralPct(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Closing Fee (₹)
          <input type="number" min={0} value={closingFee} onChange={(e) => setClosingFee(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Shipping / Easy Ship Fee (₹)
          <input type="number" min={0} value={shippingFee} onChange={(e) => setShippingFee(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          GST on Fees (%)
          <input type="number" min={0} value={gstPct} onChange={(e) => setGstPct(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Net Payout (After Fees &amp; GST)</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(payout)}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Net Profit Per Order</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{inr.format(netProfit)}</div>
        </div>
      </div>
      <dl className="mt-4 divide-y rounded-lg border text-sm">
        <div className="flex justify-between px-4 py-2"><dt className="text-slate-600">Referral Fee</dt><dd className="font-medium text-slate-900">{inr.format(refAmt)}</dd></div>
        <div className="flex justify-between px-4 py-2"><dt className="text-slate-600">GST on Fees</dt><dd className="font-medium text-slate-900">{inr.format(gstOnFees)}</dd></div>
        <div className="flex justify-between px-4 py-2"><dt className="text-slate-600">Total Amazon Fees</dt><dd className="font-medium text-slate-900">{inr.format(totalFees)}</dd></div>
      </dl>
    </div>
  );
}

function MeeshoCalc({ name }: { name: string }) {
  const [price, setPrice] = useState("650");
  const [cost, setCost] = useState("320");
  const [deductions, setDeductions] = useState("75");
  const [returnRate, setReturnRate] = useState("12");

  const p = pNum(price);
  const c = pNum(cost);
  const d = pNum(deductions);
  const rr = Math.min(100, Math.max(0, parseFloat(returnRate) || 0)) / 100;

  const deliveredProfit = p - d - c;
  const returnLoss = c + d;
  const expectedProfit = (1 - rr) * deliveredProfit - rr * returnLoss;

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-sm font-medium text-slate-700">
          Order / Supplier Price (₹)
          <input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Product / Sourcing Cost (₹)
          <input type="number" min={0} value={cost} onChange={(e) => setCost(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Shipping / Deductions (₹)
          <input type="number" min={0} value={deductions} onChange={(e) => setDeductions(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Return Rate (%)
          <input type="number" min={0} max={100} value={returnRate} onChange={(e) => setReturnRate(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
        </label>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="text-xs text-slate-600">Profit Per Delivered Order</div>
          <div className="mt-1 text-xl font-bold text-slate-800">{inr.format(deliveredProfit)}</div>
        </div>
        <div className="rounded-lg bg-blue-50 p-4">
          <div className="text-xs text-slate-600">Expected Profit (After Returns)</div>
          <div className="mt-1 text-2xl font-bold text-blue-800">{inr.format(expectedProfit)}</div>
        </div>
      </div>
    </div>
  );
}

export default function CalculatorRunner({ slug, name }: { slug: string; name: string }) {
  switch (slug) {
    case "emi-calculator":
      return <EmiCalc name={name} />;
    case "gst-calculator":
      return <GstCalc name={name} />;
    case "zakat-calculator":
      return <ZakatCalc name={name} />;
    case "profit-margin-calculator":
      return <MarginCalc name={name} />;
    case "retail-merchandise-math-calculator":
      return <RetailMathCalc name={name} />;
    case "discount-calculator":
      return <DiscountCalc name={name} />;
    case "percentage-calculator":
      return <PercentageCalc name={name} />;
    case "age-calculator":
      return <AgeCalc name={name} />;
    case "amazon-india-fee-calculator":
      return <AmazonFeeCalc name={name} />;
    case "meesho-profit-calculator":
      return <MeeshoCalc name={name} />;
    default:
      return <MarginCalc name={name} />;
  }
}

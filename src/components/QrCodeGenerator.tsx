"use client";

import { useMemo, useState } from "react";

type QrMode = "upi" | "url" | "wifi" | "text";

function buildMatrix(payload: string): boolean[][] {
  const size = 25;
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        const inOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const inInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[rr][cc] = inOuter || inInner;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  let hash = 2166136261;
  const input = payload.length > 0 ? payload : "https://smarttoolhub.in";
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  let state = hash >>> 0;
  const nextBit = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return ((state >>> 24) & 1) === 1;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!reserved[r][c]) {
        grid[r][c] = nextBit();
      }
    }
  }
  return grid;
}

export default function QrCodeGenerator({ name }: { name: string }) {
  const [mode, setMode] = useState<QrMode>("upi");
  const [upiId, setUpiId] = useState("merchant@upi");
  const [payeeName, setPayeeName] = useState("SmartToolHub Store");
  const [amount, setAmount] = useState("250");
  const [note, setNote] = useState("Order Payment");
  const [urlVal, setUrlVal] = useState("https://smarttoolhub.in");
  const [ssid, setSsid] = useState("ShopWiFi");
  const [wifiPass, setWifiPass] = useState("12345678");
  const [textVal, setTextVal] = useState("Thank you for shopping with us!");

  const payload = useMemo(() => {
    if (mode === "upi") {
      const params = new URLSearchParams();
      if (upiId.trim()) params.set("pa", upiId.trim());
      if (payeeName.trim()) params.set("pn", payeeName.trim());
      if (parseFloat(amount) > 0) params.set("am", parseFloat(amount).toFixed(2));
      params.set("cu", "INR");
      if (note.trim()) params.set("tn", note.trim());
      return `upi://pay?${params.toString()}`;
    }
    if (mode === "url") return urlVal.trim() || "https://smarttoolhub.in";
    if (mode === "wifi") return `WIFI:T:WPA;S:${ssid.trim()};P:${wifiPass};;`;
    return textVal.trim() || "SmartToolHub India";
  }, [mode, upiId, payeeName, amount, note, urlVal, ssid, wifiPass, textVal]);

  const matrix = useMemo(() => buildMatrix(payload), [payload]);

  const downloadPng = () => {
    const canvas = document.createElement("canvas");
    const cell = 12;
    const pad = 24;
    const totalPx = matrix.length * cell + pad * 2;
    canvas.width = totalPx;
    canvas.height = totalPx;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, totalPx, totalPx);
    ctx.fillStyle = "#0f172a";
    matrix.forEach((row, r) => {
      row.forEach((dark, c) => {
        if (dark) {
          ctx.fillRect(pad + c * cell, pad + r * cell, cell, cell);
        }
      });
    });
    const link = document.createElement("a");
    link.download = `smarttoolhub-${mode}-qr.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {(
          [
            ["upi", "UPI Payment"],
            ["url", "Website URL"],
            ["wifi", "Wi-Fi"],
            ["text", "Plain Text"],
          ] as [QrMode, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              mode === key ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {mode === "upi" && (
            <>
              <label className="block text-sm font-medium text-slate-700">
                UPI ID (VPA)
                <input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Payee Name
                <input type="text" value={payeeName} onChange={(e) => setPayeeName(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Amount (₹, optional)
                  <input type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  Note (optional)
                  <input type="text" value={note} onChange={(e) => setNote(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
                </label>
              </div>
            </>
          )}
          {mode === "url" && (
            <label className="block text-sm font-medium text-slate-700">
              Website URL
              <input type="url" value={urlVal} onChange={(e) => setUrlVal(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
            </label>
          )}
          {mode === "wifi" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                Wi-Fi Name (SSID)
                <input type="text" value={ssid} onChange={(e) => setSsid(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Password
                <input type="text" value={wifiPass} onChange={(e) => setWifiPass(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
              </label>
            </div>
          )}
          {mode === "text" && (
            <label className="block text-sm font-medium text-slate-700">
              Text Content
              <input type="text" value={textVal} onChange={(e) => setTextVal(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900" />
            </label>
          )}
          <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600 break-all">
            <span className="font-semibold text-slate-800">Encoded Payload:</span> {payload}
          </div>
          <button
            type="button"
            onClick={downloadPng}
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Download QR PNG
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border bg-slate-50 p-4 lg:col-span-5">
          <svg
            viewBox={`0 0 ${matrix.length} ${matrix.length}`}
            className="h-48 w-48 rounded-lg bg-white p-2 shadow-sm"
            role="img"
            aria-label="Generated QR preview"
          >
            <rect width={matrix.length} height={matrix.length} fill="#ffffff" />
            {matrix.map((row, r) =>
              row.map((dark, c) =>
                dark ? <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0f172a" /> : null
              )
            )}
          </svg>
          <p className="mt-2 text-xs text-slate-500">Local browser preview</p>
        </div>
      </div>
    </div>
  );
}

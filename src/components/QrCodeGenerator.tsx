"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

type QrMode = "upi" | "url" | "wifi" | "text";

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
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const payload = (() => {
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
  })();

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(payload, {
      errorCorrectionLevel: "M",
      margin: 2,
      width: 320,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then((url) => {
        if (!active) return;
        setQrDataUrl(url);
        setErrorMsg("");
      })
      .catch(() => {
        if (!active) return;
        setErrorMsg("Could not render QR code for this input.");
      });
    return () => {
      active = false;
    };
  }, [payload]);

  const downloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `smarttoolhub-${mode}-qr.png`;
    link.href = qrDataUrl;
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
          {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
          <button
            type="button"
            onClick={downloadPng}
            disabled={!qrDataUrl}
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
          >
            Download QR PNG
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border bg-slate-50 p-4 lg:col-span-5">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="Generated QR preview"
              className="h-48 w-48 rounded-lg bg-white p-2 shadow-sm"
            />
          ) : (
            <div className="flex h-48 w-48 items-center justify-center rounded-lg bg-white text-xs text-slate-400">
              Generating QR...
            </div>
          )}
          <p className="mt-2 text-xs text-slate-500">ISO QR preview (Level M, client-side)</p>
        </div>
      </div>
    </div>
  );
}

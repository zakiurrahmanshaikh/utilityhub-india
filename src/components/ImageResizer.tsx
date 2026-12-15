"use client";

import { useState } from "react";

export default function ImageResizer({ name }: { name: string }) {
  const [width, setWidth] = useState("800");
  const [height, setHeight] = useState("800");
  const [quality, setQuality] = useState("82");
  const [format, setFormat] = useState<"image/jpeg" | "image/webp">("image/jpeg");
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [sourceName, setSourceName] = useState("resized-image");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputBytes, setOutputBytes] = useState<number | null>(null);

  const renderResized = (imgSrc: string, wStr: string, hStr: string, qStr: string, mime: "image/jpeg" | "image/webp") => {
    const w = Math.max(16, Math.min(4000, parseInt(wStr, 10) || 800));
    const h = Math.max(16, Math.min(4000, parseInt(hStr, 10) || 800));
    const q = Math.min(1, Math.max(0.1, (parseInt(qStr, 10) || 82) / 100));

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          setOutputBytes(blob.size);
          setPreviewUrl(URL.createObjectURL(blob));
        },
        mime,
        q
      );
    };
    img.src = imgSrc;
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSourceName(file.name.replace(/\.[^.]+$/, "") || "resized-image");
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      if (!result) return;
      setSourceUrl(result);
      renderResized(result, width, height, quality, format);
    };
    reader.readAsDataURL(file);
  };

  const applyPreset = (w: number, h: number, q: number) => {
    setWidth(String(w));
    setHeight(String(h));
    setQuality(String(q));
    if (sourceUrl) {
      renderResized(sourceUrl, String(w), String(h), String(q), format);
    }
  };

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <p className="mt-1 text-sm text-slate-600">
        All resizing runs locally in your browser—your images are never uploaded to a server.
      </p>

      <div className="mt-4">
        <label className="block text-sm font-medium text-slate-700">
          Choose Image (JPG, PNG, WebP)
          <input type="file" accept="image/*" onChange={handleFile} className="mt-1 block w-full text-sm text-slate-700" />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => applyPreset(600, 600, 80)} className="rounded-md border px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-500">
          Form / Square (600×600)
        </button>
        <button type="button" onClick={() => applyPreset(1200, 1200, 85)} className="rounded-md border px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-500">
          Marketplace (1200×1200)
        </button>
        <button type="button" onClick={() => applyPreset(1200, 630, 82)} className="rounded-md border px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-500">
          Banner (1200×630)
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-4">
        <label className="block text-sm font-medium text-slate-700">
          Width (px)
          <input
            type="number"
            min={16}
            max={4000}
            value={width}
            onChange={(e) => {
              setWidth(e.target.value);
              if (sourceUrl) renderResized(sourceUrl, e.target.value, height, quality, format);
            }}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Height (px)
          <input
            type="number"
            min={16}
            max={4000}
            value={height}
            onChange={(e) => {
              setHeight(e.target.value);
              if (sourceUrl) renderResized(sourceUrl, width, e.target.value, quality, format);
            }}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Quality (10–100%)
          <input
            type="number"
            min={10}
            max={100}
            value={quality}
            onChange={(e) => {
              setQuality(e.target.value);
              if (sourceUrl) renderResized(sourceUrl, width, height, e.target.value, format);
            }}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Output Format
          <select
            value={format}
            onChange={(e) => {
              const nextFmt = e.target.value as "image/jpeg" | "image/webp";
              setFormat(nextFmt);
              if (sourceUrl) renderResized(sourceUrl, width, height, quality, nextFmt);
            }}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
          >
            <option value="image/jpeg">JPEG (.jpg)</option>
            <option value="image/webp">WebP (.webp)</option>
          </select>
        </label>
      </div>

      {previewUrl && (
        <div className="mt-5 rounded-xl border bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-slate-700">
              <span className="font-semibold">Output Size:</span>{" "}
              {outputBytes !== null ? `${(outputBytes / 1024).toFixed(1)} KB` : "—"}
            </div>
            <a
              href={previewUrl}
              download={`${sourceName}-${width}x${height}.${format === "image/webp" ? "webp" : "jpg"}`}
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Download Resized Image
            </a>
          </div>
          <img src={previewUrl} alt="Resized preview" className="mt-4 max-h-64 rounded-lg border bg-white object-contain" />
        </div>
      )}
    </div>
  );
}

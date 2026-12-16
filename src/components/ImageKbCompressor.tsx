"use client";

import { useState } from "react";

export default function ImageKbCompressor({ name }: { name: string }) {
  const [targetKbStr, setTargetKbStr] = useState("100");
  const [maxDimStr, setMaxDimStr] = useState("1200");
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [fileBaseName, setFileBaseName] = useState("compressed-photo");
  const [originalKb, setOriginalKb] = useState<number | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultKb, setResultKb] = useState<number | null>(null);
  const [usedQuality, setUsedQuality] = useState<number>(80);

  const compressToTarget = (
    dataUrl: string,
    targetKb: number,
    maxDim: number
  ) => {
    const img = new Image();
    img.onload = () => {
      const limit = Math.max(120, Math.min(4000, maxDim || 1200));
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (w > limit || h > limit) {
        if (w >= h) {
          h = Math.round((h * limit) / w);
          w = limit;
        } else {
          w = Math.round((w * limit) / h);
          h = limit;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      const goalBytes = Math.max(10, targetKb) * 1024;
      let low = 0.1;
      let high = 0.95;
      let bestBlob: Blob | null = null;
      let bestQ = 80;

      const tryQuality = (q: number): Promise<Blob | null> =>
        new Promise((resolve) => {
          canvas.toBlob((blob) => resolve(blob), "image/jpeg", q);
        });

      (async () => {
        for (let i = 0; i < 8; i++) {
          const mid = (low + high) / 2;
          const b = await tryQuality(mid);
          if (!b) break;
          bestBlob = b;
          bestQ = Math.round(mid * 100);
          if (b.size > goalBytes) {
            high = mid;
          } else {
            low = mid;
          }
        }
        if (!bestBlob) {
          bestBlob = await tryQuality(0.75);
          bestQ = 75;
        }
        if (bestBlob) {
          setResultKb(bestBlob.size / 1024);
          setUsedQuality(bestQ);
          setResultUrl(URL.createObjectURL(bestBlob));
        }
      })();
    };
    img.src = dataUrl;
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileBaseName(file.name.replace(/\.[^.]+$/, "") || "compressed-photo");
    setOriginalKb(file.size / 1024);
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === "string" ? reader.result : null;
      if (!res) return;
      setSourceUrl(res);
      compressToTarget(res, parseFloat(targetKbStr) || 100, parseInt(maxDimStr, 10) || 1200);
    };
    reader.readAsDataURL(file);
  };

  const applyPresetKb = (kb: number) => {
    setTargetKbStr(String(kb));
    if (sourceUrl) {
      compressToTarget(sourceUrl, kb, parseInt(maxDimStr, 10) || 1200);
    }
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">{name}</h2>
      <p className="mt-1 text-xs text-slate-600 sm:text-sm">
        Compress JPG, PNG, or WebP photos toward a target KB limit locally in your browser—no server upload.
      </p>

      <div className="mt-4">
        <label className="block text-sm font-semibold text-slate-800">
          Select Image File
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="mt-1.5 block w-full text-sm text-slate-700"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500">Target KB presets:</span>
        {[20, 50, 100, 200].map((kb) => (
          <button
            key={kb}
            type="button"
            onClick={() => applyPresetKb(kb)}
            className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition ${
              parseFloat(targetKbStr) === kb
                ? "bg-blue-700 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400"
            }`}
          >
            ~{kb} KB
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Target Size (KB)
          <input
            type="number"
            min={10}
            max={5000}
            value={targetKbStr}
            onChange={(e) => {
              setTargetKbStr(e.target.value);
              if (sourceUrl) {
                compressToTarget(sourceUrl, parseFloat(e.target.value) || 100, parseInt(maxDimStr, 10) || 1200);
              }
            }}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Max Width / Height (px)
          <input
            type="number"
            min={120}
            max={4000}
            value={maxDimStr}
            onChange={(e) => {
              setMaxDimStr(e.target.value);
              if (sourceUrl) {
                compressToTarget(sourceUrl, parseFloat(targetKbStr) || 100, parseInt(e.target.value, 10) || 1200);
              }
            }}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900"
          />
        </label>
      </div>

      {(originalKb !== null || resultKb !== null) && (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <div className="text-xs text-slate-600">Original Size</div>
            <div className="mt-1 text-base font-bold text-slate-900">
              {originalKb !== null ? `${originalKb.toFixed(1)} KB` : "—"}
            </div>
          </div>
          <div className="rounded-xl bg-blue-50 p-3.5">
            <div className="text-xs text-slate-600">Compressed JPEG Size</div>
            <div className="mt-1 text-base font-bold text-blue-800">
              {resultKb !== null ? `${resultKb.toFixed(1)} KB` : "—"}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50 p-3.5">
            <div className="text-xs text-slate-600">Quality Applied</div>
            <div className="mt-1 text-base font-bold text-emerald-800">{usedQuality}%</div>
          </div>
        </div>
      )}

      {resultUrl && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-slate-50 p-4">
          <img
            src={resultUrl}
            alt="Compressed image preview"
            className="max-h-40 rounded-lg border bg-white object-contain"
          />
          <a
            href={resultUrl}
            download={`${fileBaseName}-${Math.round(resultKb || 0)}kb.jpg`}
            className="inline-flex min-h-[42px] items-center rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Download Compressed JPG
          </a>
        </div>
      )}
    </div>
  );
}

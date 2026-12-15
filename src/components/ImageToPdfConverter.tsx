"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

interface SelectedPhoto {
  name: string;
  dataUrl: string;
  mimeType: "image/jpeg" | "image/png";
}

export default function ImageToPdfConverter({ name }: { name: string }) {
  const [photos, setPhotos] = useState<SelectedPhoto[]>([]);
  const [pageMode, setPageMode] = useState<"fit" | "a4">("fit");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = Array.from(e.target.files || []);
    if (list.length === 0) return;
    setErr("");
    setPdfUrl(null);

    const loaded: SelectedPhoto[] = [];
    for (const file of list) {
      const mime: "image/jpeg" | "image/png" = file.type.includes("png") ? "image/png" : "image/jpeg";
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => (typeof reader.result === "string" ? resolve(reader.result) : reject());
        reader.onerror = () => reject();
        reader.readAsDataURL(file);
      });
      loaded.push({ name: file.name, dataUrl, mimeType: mime });
    }
    setPhotos(loaded);
  };

  const buildPdf = async () => {
    if (photos.length === 0) return;
    setBusy(true);
    setErr("");
    try {
      const doc = await PDFDocument.create();
      for (const p of photos) {
        const base64 = p.dataUrl.split(",")[1] || "";
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

        const embedded =
          p.mimeType === "image/png" ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);

        if (pageMode === "a4") {
          const a4W = 595.28;
          const a4H = 841.89;
          const margin = 28;
          const page = doc.addPage([a4W, a4H]);
          const scale = Math.min((a4W - margin * 2) / embedded.width, (a4H - margin * 2) / embedded.height);
          const drawW = embedded.width * scale;
          const drawH = embedded.height * scale;
          page.drawImage(embedded, {
            x: (a4W - drawW) / 2,
            y: (a4H - drawH) / 2,
            width: drawW,
            height: drawH,
          });
        } else {
          const page = doc.addPage([embedded.width, embedded.height]);
          page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
        }
      }
      const pdfBytes = await doc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      setPdfUrl(URL.createObjectURL(blob));
    } catch {
      setErr("Could not convert one or more images. Try standard JPG or PNG files.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
      <p className="mt-1 text-sm text-slate-600">
        Combine JPG or PNG images into a PDF locally in your browser—no server upload.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Select JPG or PNG Images
          <input
            type="file"
            accept="image/jpeg,image/png"
            multiple
            onChange={handleFiles}
            className="mt-1 block w-full text-sm text-slate-700"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Page Layout
          <select
            value={pageMode}
            onChange={(e) => setPageMode(e.target.value as "fit" | "a4")}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-slate-900"
          >
            <option value="fit">Fit to Image Size</option>
            <option value="a4">A4 Centered Page</option>
          </select>
        </label>
      </div>

      {photos.length > 0 && (
        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
          Selected <b>{photos.length}</b> image{photos.length > 1 ? "s" : ""}:{" "}
          {photos.map((p) => p.name).join(", ")}
        </div>
      )}

      {err && <p className="mt-3 text-xs text-red-600">{err}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={buildPdf}
          disabled={photos.length === 0 || busy}
          className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
        >
          {busy ? "Building PDF..." : "Create PDF"}
        </button>
        {pdfUrl && (
          <a
            href={pdfUrl}
            download="smarttoolhub-images.pdf"
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Download PDF
          </a>
        )}
      </div>
    </div>
  );
}

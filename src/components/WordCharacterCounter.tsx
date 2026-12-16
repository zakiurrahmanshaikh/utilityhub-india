"use client";

import { useMemo, useState } from "react";

export default function WordCharacterCounter({ name }: { name: string }) {
  const [text, setText] = useState(
    "Paste or type any text here to count words, characters, sentences, paragraphs, and estimated reading time globally in your browser."
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length
      : 0;
    const paragraphs = trimmed
      ? text.split(/\n+/).map((p) => p.trim()).filter(Boolean).length
      : 0;
    const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;

    return {
      words,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingMinutes,
    };
  }, [text]);

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{name}</h2>
          <p className="text-xs text-slate-600 sm:text-sm">
            Instant word, character, sentence, paragraph, and reading-time counts—processed locally in your browser.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(text).catch(() => {})}
            className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          >
            Copy Text
          </button>
          <button
            type="button"
            onClick={() => setText("")}
            className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-live="polite">
        <div className="rounded-xl bg-blue-50 p-3.5">
          <div className="text-xs text-slate-600">Words</div>
          <div className="mt-1 text-xl font-extrabold text-blue-900">{stats.words.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5">
          <div className="text-xs text-slate-600">Characters</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{stats.charsWithSpaces.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5">
          <div className="text-xs text-slate-600">No Spaces</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{stats.charsNoSpaces.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5">
          <div className="text-xs text-slate-600">Sentences</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{stats.sentences.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5">
          <div className="text-xs text-slate-600">Paragraphs</div>
          <div className="mt-1 text-xl font-bold text-slate-900">{stats.paragraphs.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-emerald-50 p-3.5">
          <div className="text-xs text-slate-600">Read Time</div>
          <div className="mt-1 text-xl font-extrabold text-emerald-900">~{stats.readingMinutes} min</div>
        </div>
      </div>

      <label className="mt-4 block text-xs font-semibold text-slate-700">
        Your Text
        <textarea
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste text here..."
          className="mt-1.5 w-full rounded-xl border border-slate-300 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </label>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

type AdsWindow = Window & { adsbygoogle?: unknown[] };

export default function AdSlot({ className = "" }: { className?: string }) {
  const enabled = Boolean(site.adsenseClient && site.adsenseSlot);
  const pushed = useRef(false);

  useEffect(() => {
    if (!enabled || pushed.current) return;
    pushed.current = true;
    try {
      const w = window as AdsWindow;
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a script that has not loaded yet: safe to ignore.
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <aside aria-label="Advertisement" className={`my-8 min-h-[280px] ${className}`}>
      <p className="mb-1 text-center text-[10px] uppercase tracking-wide text-slate-400">Advertisement</p>
      <ins
        className="adsbygoogle block"
        data-ad-client={site.adsenseClient}
        data-ad-slot={site.adsenseSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

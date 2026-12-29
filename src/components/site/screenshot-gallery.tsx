"use client";

import { Expand, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Screenshot } from "@/config/assets";
import { PhoneFrame } from "@/components/site/phone-frame";

export function ScreenshotGallery({ items }: { items: Screenshot[] }) {
  const [active, setActive] = useState<Screenshot | null>(null);

  useEffect(() => {
    if (!active) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              onClick={() => setActive(item)}
              aria-label={`Open larger view: ${item.caption} screenshot`}
              className="group relative block w-full rounded-3xl text-left focus-visible:outline-none"
            >
              <div className="rounded-[2.2rem] bg-gradient-to-b from-brand-soft/70 to-transparent p-5 transition group-hover:-translate-y-1">
                <PhoneFrame screenshot={item} />
              </div>
              <span className="absolute right-7 top-7 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-foreground opacity-0 shadow-sm transition group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden />
              </span>
              <span className="mt-4 block text-center">
                <span className="block text-base font-semibold text-foreground">
                  {item.caption}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  {item.description}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.caption} screenshot`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-full w-full max-w-md overflow-y-auto rounded-3xl border border-border bg-surface p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close screenshot view"
              autoFocus
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:bg-brand-soft"
            >
              <X className="h-4.5 w-4.5" aria-hidden />
            </button>
            <PhoneFrame screenshot={active} sizes="(max-width: 768px) 70vw, 300px" />
            <div className="mt-5 text-center">
              <h3 className="text-lg font-semibold text-foreground">{active.caption}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {active.description}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

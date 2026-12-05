"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className="group inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-white/50 transition-colors hover:text-brand-yellow"
    >
      Back to top
      <span className="flex h-8 w-8 items-center justify-center border border-white/15 transition-all duration-300 group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-navy">
        <ArrowUp className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

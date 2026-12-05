"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/content/site";
import { track } from "@/lib/analytics";

export function WhatsAppButton() {
  if (!whatsappHref) {
    return (
      <Link
        href="/contact"
        aria-label="Contact Crossword Media"
        className="group fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-brand-yellow py-3 pl-4 pr-5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-navy shadow-[0_14px_40px_-12px_rgba(245,185,0,0.7)] transition-transform duration-300 ease-premium hover:scale-[1.03] sm:bottom-7 sm:right-7"
        onClick={() => track("contact_cta_click", { location: "floating" })}
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
        Start a project
      </Link>
    );
  }

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Crossword Media on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#0B1428] py-3 pl-3 pr-4 text-white shadow-[0_16px_40px_-16px_rgba(11,20,40,0.8)] ring-1 ring-white/15 transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:ring-brand-yellow sm:bottom-7 sm:right-7"
      onClick={() => track("whatsapp_click", { location: "floating" })}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-navy">
        <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <span className="hidden text-[0.7rem] font-semibold uppercase tracking-[0.16em] sm:block">
        WhatsApp
      </span>
    </a>
  );
}

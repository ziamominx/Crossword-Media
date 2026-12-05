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
        className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow text-navy shadow-[0_14px_40px_-12px_rgba(245,185,0,0.7)] transition-transform duration-300 ease-premium hover:scale-105 sm:bottom-7 sm:right-7"
        onClick={() => track("contact_cta_click", { location: "floating" })}
      >
        <MessageCircle className="h-6 w-6" strokeWidth={1.8} />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-navy px-3 py-2 text-[0.68rem] uppercase tracking-[0.16em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block">
          Start a conversation
        </span>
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

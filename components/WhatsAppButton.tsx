"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";
import { whatsappHref } from "@/content/site";
import { WhatsAppLogo } from "@/components/icons";
import { track } from "@/lib/analytics";

const DISMISS_KEY = "cm-whatsapp-shortcut-dismissed";

/**
 * Floating contact shortcut. It stays out of the way until a section marked
 * `data-contact-anchor` (the closing CTA or the enquiry block) is on screen,
 * and the visitor can dismiss it for good with the close control.
 */
export function WhatsAppButton() {
  const pathname = usePathname();
  const [hydrated, setHydrated] = useState(false);
  const [contactInView, setContactInView] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setHydrated(true);
    try {
      setDismissed(window.localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      // Storage can be blocked; the shortcut still works, just not remembered.
    }
  }, []);

  useEffect(() => {
    let observer: IntersectionObserver | undefined;

    const observe = () => {
      observer?.disconnect();
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-contact-anchor]"),
      );

      if (!targets.length) {
        setContactInView(false);
        return;
      }

      const visible = new Set<Element>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          }
          setContactInView(visible.size > 0);
        },
        // Trigger as soon as a contact section reaches the lower part of the
        // viewport. A percentage threshold would never fire on the contact
        // page, where the enquiry section is several screens tall.
        { threshold: 0, rootMargin: "0px 0px -12% 0px" },
      );

      targets.forEach((target) => observer?.observe(target));
    };

    const frame = window.requestAnimationFrame(observe);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore: dismissal still applies for this page view.
    }
  };

  if (!hydrated || !contactInView || dismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7">
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Crossword Media on WhatsApp"
          className="group flex items-center gap-3 rounded-full bg-[#0B1428] py-3 pl-3 pr-4 text-white shadow-[0_16px_40px_-16px_rgba(11,20,40,0.8)] ring-1 ring-white/15 transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:ring-brand-yellow"
          onClick={() => track("whatsapp_click", { location: "floating" })}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
            <WhatsAppLogo className="h-5 w-5" />
          </span>
          <span className="hidden text-[0.7rem] font-semibold uppercase tracking-[0.16em] sm:block">
            WhatsApp
          </span>
        </a>
      ) : (
        <Link
          href="/contact"
          aria-label="Contact Crossword Media"
          className="group flex items-center gap-2 rounded-full bg-brand-yellow py-3 pl-4 pr-5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-navy shadow-[0_14px_40px_-12px_rgba(245,185,0,0.7)] transition-transform duration-300 ease-premium hover:scale-[1.03]"
          onClick={() => track("contact_cta_click", { location: "floating" })}
        >
          <MessageCircle className="h-5 w-5" strokeWidth={1.8} />
          Start a project
        </Link>
      )}

      <button
        type="button"
        onClick={dismiss}
        aria-label="Hide the contact shortcut"
        title="Hide"
        className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-navy text-white shadow-[0_6px_16px_-6px_rgba(11,20,40,0.9)] transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
      >
        <X className="h-3.5 w-3.5" strokeWidth={2.4} />
      </button>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { WhatsAppLogo } from "@/components/icons";
import { whatsappHref } from "@/content/site";
import { verticals } from "@/content/services";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
];

const secondaryLinks = [
  { label: "Our Work", href: "/our-work" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-premium",
        scrolled || megaOpen
          ? "bg-navy/95 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md"
          : "bg-gradient-to-b from-navy/70 to-transparent",
      )}
      onMouseLeave={scheduleClose}
    >
      <div
        className="shell flex h-[76px] items-center justify-between gap-4 lg:h-[84px]"
      >
        <BrandMark />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex"
          onMouseEnter={() => closeTimer.current && clearTimeout(closeTimer.current)}
        >
          {primaryLinks.map((item) => (
            <NavLink
              key={item.href}
              {...item}
              active={isActive(item.href)}
            />
          ))}

          <div className="relative" onMouseEnter={openMega}>
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="services-mega-menu"
              onClick={() => setMegaOpen((open) => !open)}
              onFocus={openMega}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-2 font-display text-[0.72rem] font-medium tracking-[0.02em] transition-colors duration-300",
                isActive("/services") || megaOpen
                  ? "text-brand-yellow"
                  : "text-white/80 hover:text-white",
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-300",
                  megaOpen && "rotate-180",
                )}
              />
            </button>
          </div>

          {secondaryLinks.map((item) => (
            <NavLink key={item.href} {...item} active={isActive(item.href)} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Crossword Media on WhatsApp"
              title="WhatsApp"
              onClick={() => track("whatsapp_click", { location: "navbar" })}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-12px_rgba(37,211,102,0.9)] transition-transform duration-300 ease-premium hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
            >
              <WhatsAppLogo className="h-5 w-5" />
            </a>
          ) : null}
          <Link
            href="/contact"
            className="btn-primary hidden !px-5 !py-3 text-[0.8rem] sm:inline-flex"
            onClick={() => track("contact_cta_click", { location: "navbar" })}
          >
            Let&apos;s talk
            <ArrowRight className="btn-arrow h-4 w-4" />
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-brand-yellow hover:text-brand-yellow lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <div
        id="services-mega-menu"
        className={cn(
          "absolute inset-x-0 top-full hidden origin-top border-t border-white/10 bg-navy/95 backdrop-blur-xl transition-all duration-300 ease-premium lg:block",
          megaOpen
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0",
        )}
        role="region"
        aria-label="Services menu"
      >
        <div className="shell grid grid-cols-12 gap-8 py-10">
          {verticals.map((vertical) => (
            <div key={vertical.slug} className="col-span-3">
              <Link
                href={vertical.path}
                className="group flex items-baseline gap-3 text-white"
              >
                <span className="font-display text-[0.65rem] tracking-[0.2em] text-brand-yellow">
                  {vertical.number}
                </span>
                <span className="font-display text-[0.95rem] font-medium leading-snug tracking-[-0.01em] transition-colors group-hover:text-brand-yellow">
                  {vertical.title}
                </span>
              </Link>
              <ul className="mt-4 space-y-2.5 border-l border-white/10 pl-4">
                {vertical.capabilities.map((capability) => (
                  <li key={capability.slug}>
                    <Link
                      href={`/services/${vertical.slug}/${capability.slug}`}
                      className="text-[0.82rem] text-white/60 transition-colors hover:text-white"
                    >
                      {capability.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-3 border-l border-white/10 pl-8">
            <p className="eyebrow text-brand-yellow">Integrated partner</p>
            <p className="mt-4 font-display text-[1.05rem] leading-snug text-white">
              One partner across media, digital and brand influence.
            </p>
            <p className="mt-3 text-[0.82rem] leading-relaxed text-white/55">
              Three connected capabilities, planned around a single business objective.
            </p>
            <Link
              href="/services"
              className="link-arrow mt-6 text-brand-yellow"
            >
              All services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 top-0 z-40 flex flex-col bg-navy transition-all duration-500 ease-premium lg:hidden",
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0",
        )}
      >
        <div className="mt-[76px] flex-1 overflow-y-auto">
          <div className="shell flex min-h-full flex-col pb-10 pt-8">
            <nav aria-label="Mobile" className="flex flex-col">
              {primaryLinks.map((item) => (
                <MobileLink
                  key={item.href}
                  {...item}
                  active={isActive(item.href)}
                />
              ))}

              <button
                type="button"
                className="flex items-center justify-between border-b border-white/10 py-4 text-left font-display text-[1.35rem] tracking-[-0.02em] text-white"
                aria-expanded={mobileServices}
                onClick={() => setMobileServices((open) => !open)}
              >
                Services
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-brand-yellow transition-transform",
                    mobileServices && "rotate-180",
                  )}
                />
              </button>
              <div
                aria-hidden={!mobileServices}
                inert={!mobileServices}
                className={cn(
                  "overflow-hidden transition-all duration-500 ease-premium",
                  mobileServices ? "max-h-[900px] opacity-100" : "max-h-0 opacity-0",
                )}
              >
                <div className="space-y-6 py-5">
                  {verticals.map((vertical) => (
                    <div key={vertical.slug}>
                      <Link
                        href={vertical.path}
                        className="flex items-center gap-3 text-[0.8rem] uppercase tracking-[0.14em] text-brand-yellow"
                      >
                        <span className="font-display text-[0.65rem] text-white/40">
                          {vertical.number}
                        </span>
                        {vertical.title}
                      </Link>
                      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 pl-1">
                        {vertical.capabilities.map((capability) => (
                          <li key={capability.slug}>
                            <Link
                              href={`/services/${vertical.slug}/${capability.slug}`}
                              className="block py-1 text-[0.85rem] text-white/55"
                            >
                              {capability.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {secondaryLinks.map((item) => (
                <MobileLink
                  key={item.href}
                  {...item}
                  active={isActive(item.href)}
                />
              ))}
            </nav>

            <div className="mt-auto pt-10">
              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  className="btn-primary flex-1"
                  onClick={() => {
                    track("contact_cta_click", { location: "mobile_menu" });
                    setMobileOpen(false);
                  }}
                >
                  Let&apos;s talk
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Crossword Media on WhatsApp"
                    onClick={() => {
                      track("whatsapp_click", { location: "mobile_menu" });
                      setMobileOpen(false);
                    }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"
                  >
                    <WhatsAppLogo className="h-5 w-5" />
                  </a>
                ) : null}
              </div>
              <p className="mt-6 text-[0.72rem] uppercase tracking-[0.22em] text-white/35">
                Connecting Brands. Creating Impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  label,
  active,
  className,
}: {
  href: string;
  label: string;
  active: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative px-2.5 py-2 font-display text-[0.72rem] font-medium tracking-[0.02em] transition-colors duration-300",
        active ? "text-brand-yellow" : "text-white/80 hover:text-white",
        className,
      )}
    >
      {label}
      <span
        className={cn(
          "absolute inset-x-2.5 -bottom-1 h-px origin-left bg-brand-yellow transition-transform duration-300 ease-premium",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

function MobileLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center justify-between border-b border-white/10 py-4 font-display text-[1.35rem] tracking-[-0.02em] transition-colors",
        active ? "text-brand-yellow" : "text-white",
      )}
    >
      {label}
      <ArrowRight className="h-4 w-4 opacity-40" />
    </Link>
  );
}

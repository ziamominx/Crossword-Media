import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { footerNav, site, contactConfigured, whatsappHref } from "@/content/site";
import { trackTrend } from "@/content/magazine";
import { BackToTop } from "@/components/BackToTop";

const socialLabels: { key: keyof typeof site.social; label: string }[] = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const activeSocial = socialLabels.filter((item) => site.social[item.key]);

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-brand-yellow/5 blur-3xl" />

      <div className="shell relative">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
          <div className="md:col-span-4">
            <BrandMark />
            <p className="mt-6 font-display text-[0.95rem] uppercase tracking-[0.16em] text-brand-yellow">
              {site.tagline}
            </p>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-white/55">
              An integrated media and brand solutions company connecting businesses
              with audiences through media platforms, digital campaigns, content,
              public relations and influential partnerships.
            </p>
            {activeSocial.length ? (
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                {activeSocial.map((item) => (
                  <li key={item.key}>
                    <a
                      href={site.social[item.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[0.78rem] uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-brand-yellow"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
              <Image
                src={trackTrend.logo.src}
                alt={trackTrend.logo.alt}
                width={trackTrend.logo.width}
                height={trackTrend.logo.height}
                className="h-10 w-auto shrink-0"
              />
              <p className="text-[0.75rem] leading-relaxed text-white/45">
                Our railway magazine,
                <br />
                on Vande Bharat &amp; Shatabdi Express.
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-[0.68rem] uppercase tracking-[0.24em] text-white/40">
              Quick links
            </h2>
            <ul className="mt-5 space-y-2.5">
              {footerNav.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.88rem] text-white/65 transition-colors hover:text-brand-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-[0.68rem] uppercase tracking-[0.24em] text-white/40">
              Our services
            </h2>
            <ul className="mt-5 space-y-2.5">
              {footerNav.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.88rem] leading-relaxed text-white/65 transition-colors hover:text-brand-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-2.5">
              {footerNav.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.78rem] text-white/40 transition-colors hover:text-brand-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-[0.68rem] uppercase tracking-[0.24em] text-white/40">
              Contact
            </h2>
            <p className="mt-5 text-[0.92rem] font-semibold text-white">
              {site.contact.name}
            </p>
            <p className="mt-1 text-[0.78rem] text-white/55">{site.contact.role}</p>
            <p className="mt-0.5 text-[0.75rem] leading-relaxed text-brand-yellow/80">
              {site.contact.unit}
            </p>
            <ul className="mt-4 space-y-4 text-[0.88rem] text-white/65">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                {contactConfigured.email ? (
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                    {site.email}
                  </a>
                ) : (
                  <Link href="/contact#enquiry" className="transition-colors hover:text-white">
                    Send us an enquiry
                  </Link>
                )}
              </li>
              {contactConfigured.phone ? (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                    {site.phone}
                  </a>
                </li>
              ) : null}
              {whatsappHref ? (
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    WhatsApp business line
                  </a>
                </li>
              ) : null}
              {contactConfigured.address ? (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                  <span>{site.address}</span>
                </li>
              ) : null}
            </ul>
            <p className="mt-4 text-[0.75rem] leading-relaxed text-white/35">
              {site.hours}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-white/40">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}

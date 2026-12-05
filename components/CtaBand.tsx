import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function CtaBand({
  title,
  accent,
  description,
  primaryLabel = "Start a conversation",
  primaryHref = "/contact",
  secondaryLabel = "Explore our services",
  secondaryHref = "/services",
  image = "/images/airport.jpg",
}: {
  title: string[];
  accent?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  image?: string;
}) {
  return (
    <section
      data-contact-anchor
      className="relative isolate overflow-hidden bg-navy text-white"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/60" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-brand-yellow" />

      <div className="shell relative grid gap-10 py-20 md:grid-cols-12 md:items-end md:py-28">
        <div className="md:col-span-8">
          <Reveal>
            <p className="eyebrow text-brand-yellow">Next step</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-6 text-display-lg font-medium uppercase">
              {title.map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index === title.length - 1 && accent ? (
                    <> <span className="text-brand-yellow">{accent}</span></>
                  ) : null}
                </span>
              ))}
            </h2>
          </Reveal>
          {description ? (
            <Reveal delay={2}>
              <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-white/60">
                {description}
              </p>
            </Reveal>
          ) : null}
        </div>

        <div className="md:col-span-4">
          <Reveal delay={2}>
            <div className="flex flex-col gap-3 md:items-end">
              <Link href={primaryHref} className="btn-primary w-full sm:w-auto">
                {primaryLabel}
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
              <Link href={secondaryHref} className="btn-outline w-full sm:w-auto">
                {secondaryLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact#enquiry"
                className="mt-2 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-brand-yellow"
              >
                <Mail className="h-3.5 w-3.5" />
                Send a campaign brief
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

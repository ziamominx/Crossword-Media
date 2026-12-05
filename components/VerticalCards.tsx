import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { verticalSummaries } from "@/content/services";
import { Reveal } from "@/components/Reveal";

export function VerticalCards() {
  return (
    <div className="mt-14 grid gap-5 lg:grid-cols-3">
      {verticalSummaries.map((vertical, index) => (
        <Reveal key={vertical.slug} delay={(index + 1) as 1 | 2 | 3}>
          <article className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-navy-deep transition-colors duration-500 hover:border-brand-yellow/40">
            <Link
              href={vertical.href}
              className="absolute inset-0 z-20"
              aria-label={`${vertical.title} — learn more`}
            />
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src={vertical.image}
                alt={vertical.imageAlt}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/30 to-navy/10" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                <span className="font-display text-[0.68rem] tracking-[0.24em] text-white/70">
                  {vertical.number}
                </span>
                <span className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-all duration-300 group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-navy">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="relative flex flex-1 flex-col p-6 pt-2 md:p-8 md:pt-3">
              <h3 className="font-display text-[1.28rem] font-medium uppercase leading-tight tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-brand-yellow md:text-[1.4rem]">
                {vertical.title}
              </h3>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-white/55">
                {vertical.summary}
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-5">
                {vertical.serviceLinks.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="relative z-30 flex items-center gap-2 py-0.5 text-[0.78rem] text-white/55 transition-colors hover:text-brand-yellow"
                    >
                      <span className="h-[3px] w-[3px] rounded-full bg-brand-yellow" />
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <span className="link-arrow mt-7 text-white group-hover:text-brand-yellow">
                {vertical.cta}
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

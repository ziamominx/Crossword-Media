import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { servicePath, verticals } from "@/content/services";

/** Expanded service rows: image, number, copy and capability links for each vertical. */
export function ServiceShowcase() {
  return (
    <section id="services" className="relative bg-navy py-[clamp(3rem,5vw,5rem)]">
      <div className="shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-brand-yellow">What we do</span>
            <h2 className="mt-4 max-w-[620px] font-logo text-[clamp(1.8rem,3.2vw,2.7rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
              Three capabilities. One connected team.
            </h2>
          </div>
          <Link href="/services" className="link-arrow text-brand-yellow">
            All services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div>
          {verticals.map((vertical, index) => (
            <Reveal key={vertical.slug}>
              <article className="group grid items-center gap-6 border-t border-white/10 py-8 lg:grid-cols-2 lg:gap-12 lg:py-12">
                <div
                  className={`relative aspect-[16/10] overflow-hidden rounded-[16px] border border-white/10 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={vertical.cardImage}
                    alt={vertical.cardImageAlt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-[1600ms] ease-premium group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 font-logo text-[0.7rem] font-bold uppercase tracking-[0.24em] text-brand-yellow">
                    {vertical.number}
                  </span>
                </div>

                <div>
                  <p className="font-display text-[0.66rem] uppercase tracking-[0.22em] text-white/45">
                    {vertical.tagline}
                  </p>
                  <h3 className="mt-3 font-logo text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
                    {vertical.title}
                  </h3>
                  <p className="mt-4 max-w-[440px] text-[0.95rem] leading-[1.65] text-white/70">
                    {vertical.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {vertical.capabilities.slice(0, 5).map((capability) => (
                      <li key={capability.slug}>
                        <Link
                          href={servicePath(vertical.slug, capability.slug)}
                          className="inline-flex rounded-full border border-white/15 px-3.5 py-1.5 text-[0.74rem] text-white/70 transition-colors duration-300 hover:border-brand-yellow/60 hover:text-brand-yellow"
                        >
                          {capability.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={vertical.path}
                    className="link-arrow mt-7 text-brand-yellow"
                  >
                    Explore {vertical.shortTitle.toLowerCase()}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

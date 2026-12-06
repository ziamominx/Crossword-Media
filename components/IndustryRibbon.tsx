import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { industries } from "@/content/industries";

const images: Record<string, string> = {
  "real-estate-infrastructure": "/images/visuals/industry-realestate.jpg",
  bfsi: "/images/visuals/industry-bfsi.jpg",
  "travel-tourism-hospitality": "/images/visuals/hero-flight.jpg",
  "healthcare-wellness": "/images/visuals/industry-healthcare.jpg",
  "consumer-lifestyle": "/images/visuals/tile-media.jpg",
  "education-professional-services": "/images/visuals/industry-education.jpg",
  "technology-startups": "/images/visuals/tile-digital.jpg",
};

/** Industry cards in a continuous horizontal ribbon. */
export function IndustryRibbon() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-navy-deep py-[clamp(2.75rem,4.5vw,4rem)]">
      <div className="shell mb-7 flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <span className="eyebrow text-brand-yellow">Industries</span>
          <h2 className="mt-3 font-logo text-[clamp(1.6rem,2.8vw,2.3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
            Built for the categories we know.
          </h2>
        </Reveal>
        <Link href="/industries" className="link-arrow text-brand-yellow">
          All industries
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <Marquee duration={64}>
        {industries.map((industry) => (
          <Link
            key={industry.slug}
            href={`/industries#${industry.slug}`}
            className="group relative h-[250px] w-[280px] shrink-0 overflow-hidden rounded-[12px] border border-white/10 sm:h-[280px] sm:w-[320px]"
          >
            <Image
              src={images[industry.slug] ?? "/images/visuals/strip-transit.jpg"}
              alt=""
              fill
              sizes="(min-width: 640px) 320px, 280px"
              className="object-cover opacity-75 transition-all duration-[1200ms] ease-premium group-hover:scale-105 group-hover:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-[0.6rem] uppercase tracking-[0.24em] text-brand-yellow">
                Industry
              </p>
              <h3 className="mt-2 font-logo text-[1.05rem] font-extrabold leading-[1.15] tracking-[-0.01em] text-white">
                {industry.name}
              </h3>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[0.66rem] uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 group-hover:text-brand-yellow">
                Explore
                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </Marquee>
    </section>
  );
}

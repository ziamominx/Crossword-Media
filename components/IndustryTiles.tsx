import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { industries } from "@/content/industries";

/** One photograph per sector, drawn from the site's own image library. */
const images: Record<string, string> = {
  "real-estate-infrastructure": "/images/visuals/industry-realestate.jpg",
  bfsi: "/images/visuals/industry-bfsi.jpg",
  "travel-tourism-hospitality": "/images/visuals/hero-flight.jpg",
  "healthcare-wellness": "/images/visuals/industry-healthcare.jpg",
  "consumer-lifestyle": "/images/visuals/strip-social.jpg",
  "education-professional-services": "/images/visuals/industry-education.jpg",
  "technology-startups": "/images/visuals/tile-digital.jpg",
};

/** Seven image-led sector tiles that jump to the detailed approach below. */
export function IndustryTiles() {
  return (
    <section className="relative bg-navy pb-[clamp(2.5rem,4vw,3.5rem)] pt-10">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-logo text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.03em] text-white">
              Find your sector.
            </h2>
            <p className="text-[0.82rem] text-white/50">
              Select a sector to see the audience, services and opportunities.
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal
              key={industry.slug}
              delay={((index % 4) + 1) as 1 | 2 | 3 | 4}
            >
              <Link
                href={`#${industry.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[12px] border border-white/12 p-4 transition-[transform,border-color,box-shadow] duration-500 ease-premium hover:-translate-y-1 hover:border-brand-yellow/60 hover:shadow-[0_28px_50px_-26px_rgba(0,0,0,0.9)]"
              >
                <Image
                  src={images[industry.slug]}
                  alt={`${industry.name} sector`}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-[1300ms] ease-premium group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />

                <span className="relative flex items-start justify-between">
                  <ContentIcon
                    name={industry.icon}
                    className="h-5 w-5 text-brand-yellow"
                  />
                  <span className="font-display text-[0.6rem] tracking-[0.2em] text-white/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>

                <span className="relative flex items-end justify-between gap-3">
                  <span className="font-logo text-[0.98rem] font-bold uppercase leading-tight tracking-[-0.01em] text-white">
                    {industry.shortName}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 ease-premium group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-navy">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

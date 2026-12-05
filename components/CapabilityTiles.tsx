import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { verticals } from "@/content/services";

const tiles = [
  {
    slug: "connecting-audiences",
    title: ["Media &", "Advertising"],
    detail: "Railway · In-flight · Transit · Outdoor",
    image: "/images/visuals/tile-media.jpg",
    imageAlt: "A modern express train waiting at a station platform in the evening",
  },
  {
    slug: "digital-performance",
    title: ["Digital &", "Performance"],
    detail: "Social · Campaigns · Influencers",
    image: "/images/visuals/tile-digital.jpg",
    imageAlt: "A laptop showing campaign analytics with a phone showing social content",
  },
  {
    slug: "pr-content-brand-influence",
    title: ["PR, Content &", "Brand Influence"],
    detail: "Interviews · Podcasts · Events · Celebrity",
    image: "/images/visuals/tile-pr.jpg",
    imageAlt: "A broadcast microphone and headphones in a warm-lit studio",
  },
];

/** Three image-led capability tiles: the visual entry point to each service line. */
export function CapabilityTiles() {
  return (
    <section
      id="capabilities"
      className="relative bg-navy pb-[clamp(3rem,5vw,5rem)] pt-4 md:pt-8"
    >
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-3">
          {tiles.map((tile, index) => {
            const vertical = verticals.find((item) => item.slug === tile.slug);
            const href = vertical?.path ?? "/services";
            return (
              <Reveal
                key={tile.slug}
                delay={((index % 3) + 1) as 1 | 2 | 3}
              >
                <Link
                  href={href}
                  className="group relative flex h-[280px] flex-col justify-end overflow-hidden rounded-[14px] border border-white/15 p-6 transition-[transform,border-color,box-shadow] duration-500 ease-premium hover:-translate-y-1.5 hover:border-brand-yellow/60 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] sm:h-[285px] lg:h-[292px]"
                >
                  <Image
                    src={tile.image}
                    alt={tile.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent" />

                  <div className="relative">
                    <div className="flex items-end justify-between gap-4">
                      <div className="flex items-stretch gap-3">
                        <span className="mt-0.5 w-[3px] shrink-0 bg-brand-yellow transition-all duration-500 ease-premium group-hover:w-[5px]" />
                        <h3 className="font-logo text-[1.32rem] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-white transition-transform duration-500 ease-premium group-hover:-translate-y-0.5 sm:text-[1.45rem]">
                          {tile.title[0]}
                          <br />
                          {tile.title[1]}
                        </h3>
                      </div>
                      <span className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/45 text-white transition-all duration-500 ease-premium group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-navy">
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-premium group-hover:translate-x-0.5" />
                      </span>
                    </div>
                    <p className="mt-4 border-t border-white/25 pt-3.5 text-[0.78rem] tracking-[0.01em] text-white/80">
                      {tile.detail}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { CampaignFilm } from "@/components/CampaignFilm";
import { featuredSponsor as sponsor } from "@/content/sponsors";

/**
 * Featured campaign card: photograph on the left, campaign detail on the right
 * — the same treatment as the reference layout.
 */
export function SponsorSpotlight() {
  return (
    <section
      id="sponsor"
      aria-labelledby="sponsor-heading"
      className="bg-navy pb-[clamp(2rem,3.4vw,3rem)] pt-6 md:pt-8"
    >
      <div className="shell">
        <Reveal>
          <article className="group overflow-hidden rounded-[18px] bg-[#0f1c33] lg:grid lg:grid-cols-[1.9fr_1fr]">
            <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-[310px]">
              <Image
                src={sponsor.image.src}
                alt={sponsor.image.alt}
                fill
                sizes="(min-width: 1024px) 63vw, 100vw"
                className="object-cover transition-transform duration-[1600ms] ease-premium group-hover:scale-[1.04]"
              />
              <CampaignFilm
                variant="icon"
                src={sponsor.video.src}
                poster={sponsor.image.src}
                title={sponsor.name}
              />
            </div>

            <div className="flex flex-col justify-center gap-4 p-7 md:p-9">
              <span className="inline-flex w-fit rounded-md bg-brand-yellow px-3 py-1.5 font-display text-[0.66rem] font-bold uppercase tracking-[0.12em] text-navy">
                {sponsor.eyebrow}
              </span>
              <h2
                id="sponsor-heading"
                className="font-logo text-[clamp(1.9rem,3vw,2.55rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white"
              >
                {sponsor.name}
              </h2>
              <p className="-mt-1 text-[1rem] text-white/80">{sponsor.route}</p>
              <span className="h-[2px] w-9 bg-brand-yellow" />
              <p className="text-[0.95rem] text-white/85">{sponsor.format}</p>

              <div className="mt-3 border-t border-white/10 pt-4">
                <CampaignFilm
                  src={sponsor.video.src}
                  poster={sponsor.image.src}
                  title={sponsor.name}
                />
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

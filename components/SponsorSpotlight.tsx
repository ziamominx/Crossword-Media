import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { InlineFilm } from "@/components/InlineFilm";
import { featuredSponsor as sponsor } from "@/content/sponsors";

/**
 * Featured campaign card: the 16:9 campaign photograph on the left and the
 * 9:16 film flush to the right edge, both sized from their real aspect ratios
 * so the film fills its column instead of sitting in letterbox bars.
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
          <article className="overflow-hidden rounded-[18px] bg-[#0f1c33]">
            <div className="grid lg:grid-cols-[minmax(0,3.16fr)_minmax(0,1fr)] lg:items-stretch">
              {/* Campaign photograph, 1672x941 */}
              <div className="relative aspect-[1672/941] overflow-hidden">
                <Image
                  src={sponsor.image.src}
                  alt={sponsor.image.alt}
                  fill
                  sizes="(min-width: 1024px) 76vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1c33] via-[#0f1c33]/25 to-transparent" />
                <span className="absolute left-5 top-5 rounded-md bg-brand-yellow px-3 py-1.5 font-display text-[0.66rem] font-bold uppercase tracking-[0.12em] text-navy">
                  {sponsor.eyebrow}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h2
                    id="sponsor-heading"
                    className="font-logo text-[clamp(1.6rem,2.5vw,2.2rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white"
                  >
                    {sponsor.name}
                  </h2>
                  <p className="mt-2 text-[0.98rem] text-white/80">
                    {sponsor.route}
                  </p>
                  <span className="mt-3 block h-[2px] w-9 bg-brand-yellow" />
                  <p className="mt-3 max-w-[520px] text-[0.92rem] text-white/85">
                    {sponsor.format}
                  </p>
                </div>
              </div>

              {/* Full 9:16 film, flush to the card's right edge */}
              <div className="relative">
                <div className="relative aspect-[9/16] w-full lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
                  <InlineFilm
                    src={sponsor.video.src}
                    poster={sponsor.image.src}
                    title={`${sponsor.name} campaign film`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <dl className="grid gap-4 border-t border-white/10 p-6 sm:grid-cols-3 md:px-8">
              {sponsor.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-display text-[0.6rem] uppercase tracking-[0.2em] text-white/45">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[0.9rem] text-white/85">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

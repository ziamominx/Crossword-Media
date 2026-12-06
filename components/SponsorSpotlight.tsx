import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { InlineFilm } from "@/components/InlineFilm";
import { featuredSponsor as sponsor } from "@/content/sponsors";

/**
 * Featured campaign card: the campaign photograph on the left, the full
 * vertical film on the right (contained, never cropped), details beneath.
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
            <div className="grid lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch">
              {/* Campaign photograph */}
              <div className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-[620px]">
                <Image
                  src={sponsor.image.src}
                  alt={sponsor.image.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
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
                  <p className="mt-3 text-[0.92rem] text-white/85">
                    {sponsor.format}
                  </p>
                </div>
              </div>

              {/* Full vertical film, uncropped */}
              <div className="relative flex items-center justify-center bg-black">
                <div className="relative aspect-[9/16] w-full max-h-[80vh] lg:max-h-none lg:h-full lg:w-auto">
                  <InlineFilm
                    src={sponsor.video.src}
                    poster={sponsor.image.src}
                    title={`${sponsor.name} campaign film`}
                    className="absolute inset-0 h-full w-full object-contain"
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

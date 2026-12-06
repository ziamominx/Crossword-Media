import { Reveal } from "@/components/Reveal";
import { InlineFilm } from "@/components/InlineFilm";
import { featuredSponsor as sponsor } from "@/content/sponsors";

/**
 * Featured campaign card: the film plays directly in the page, with the
 * campaign detail beneath it.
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
          <article className="group overflow-hidden rounded-[18px] bg-[#0f1c33]">
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <InlineFilm
                src={sponsor.video.src}
                poster={sponsor.image.src}
                title={`${sponsor.name} campaign film`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute left-5 top-5 rounded-md bg-brand-yellow px-3 py-1.5 font-display text-[0.66rem] font-bold uppercase tracking-[0.12em] text-navy">
                {sponsor.eyebrow}
              </span>
            </div>

            <div className="grid gap-6 p-7 md:p-9 lg:grid-cols-[1.6fr_1fr] lg:items-center">
              <div>
                <h2
                  id="sponsor-heading"
                  className="font-logo text-[clamp(1.7rem,2.7vw,2.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white"
                >
                  {sponsor.name}
                </h2>
                <p className="mt-2 text-[1rem] text-white/80">{sponsor.route}</p>
                <span className="mt-4 block h-[2px] w-9 bg-brand-yellow" />
                <p className="mt-4 text-[0.95rem] text-white/85">
                  {sponsor.format}
                </p>
              </div>

              <dl className="grid gap-3 border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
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
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

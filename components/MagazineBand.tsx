import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { trackTrend } from "@/content/magazine";

/**
 * Track & Trend: Crossword Media's own railway magazine. Shown once on the
 * homepage as a single band — the 4th edition banner plus a short line on
 * where the magazine is carried.
 */
export function MagazineBand() {
  return (
    <section
      aria-labelledby="magazine-heading"
      className="relative overflow-hidden border-b border-white/10 bg-navy text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(245,185,0,0.08),transparent_55%)]" />
      <div className="shell relative py-[clamp(3rem,5vw,4.75rem)]">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[560px]">
              <span className="eyebrow text-brand-yellow">
                Our railway magazine
              </span>
              <h2
                id="magazine-heading"
                className="mt-4 font-logo text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white"
              >
                {trackTrend.name}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-[1.65] text-white/70">
                Crossword Media&rsquo;s own magazine, on board the Vande Bharat
                and Shatabdi Express. The 4th edition — Winter Edition, October
                to December 2026 — is out now.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {trackTrend.trains.map((train) => (
                <li
                  key={train}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-[0.74rem] text-white/70"
                >
                  {train}
                </li>
              ))}
              <li className="rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-3.5 py-1.5 text-[0.74rem] text-brand-yellow">
                {trackTrend.edition}
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <figure className="mt-8 overflow-hidden rounded-[14px] border border-white/10">
            <Image
              src={trackTrend.banner.src}
              alt={trackTrend.banner.alt}
              width={trackTrend.banner.width}
              height={trackTrend.banner.height}
              sizes="(min-width: 1280px) 1265px, 100vw"
              className="h-auto w-full"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";

const chapters = [
  {
    number: "01",
    label: "On the move",
    title: "Railway platforms, concourses and carriages",
    body: "Daily commuters, twice a day, in the same place with the same frame of mind. Station, platform and in-train formats put the brand inside a routine rather than in a feed.",
    image: "/images/visuals/hero-terminal.jpg",
    alt: "A glass railway terminal at dusk with an illuminated advertising totem",
    href: "/services/connecting-audiences",
    facts: ["Station & platform", "In-train formats", "Digital & static"],
  },
  {
    number: "02",
    label: "Above the clouds",
    title: "In-flight and airport environments",
    body: "A captive, premium audience with time to spare. Cabin, seat-back and departure-hall formats suit brands with something more considered to say — and destinations selling an experience.",
    image: "/images/visuals/hero-flight.jpg",
    alt: "An aircraft wing above a golden-hour cloudscape",
    href: "/services/connecting-audiences/in-flight-media",
    facts: ["In-cabin", "Airport visibility", "Premium audience"],
  },
  {
    number: "03",
    label: "In the moment",
    title: "Outdoor, transit and digital, working as one idea",
    body: "Large-format sites build recognition on the route people already take. Digital extends the same visual language into the feed, so the campaign compounds instead of resetting.",
    image: "/images/visuals/strip-transit.jpg",
    alt: "Commuters walking through a station concourse lined with digital panels",
    href: "/services/digital-social-media",
    facts: ["Outdoor & DOOH", "Social & performance", "One creative system"],
  },
];

/**
 * Pinned three-chapter story. The section holds the viewport while the reader
 * scrolls through it, swapping imagery and copy — the long-form, continuous
 * part of the homepage. Mobile gets the same chapters stacked, without the pin.
 */
export function ScrollChapters() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const total = track.offsetHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress(ratio);
      setActive(Math.min(chapters.length - 1, Math.floor(ratio * chapters.length)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const chapter = chapters[active];

  return (
    // No overflow-hidden here: it would turn this into a scroll container and
    // break position: sticky, leaving the panel to scroll away and expose the
    // tall track below it as empty space.
    <section className="relative bg-navy">
      <div className="shell pb-8 pt-[clamp(3.5rem,6vw,6rem)]">
        <Reveal>
          <span className="eyebrow text-brand-yellow">Where brands meet people</span>
          <h2 className="mt-4 max-w-[720px] font-logo text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
            Three places. One continuous journey.
          </h2>
          <p className="mt-4 max-w-[520px] text-[0.98rem] leading-[1.65] text-white/65">
            Keep scrolling: the audience moves through these environments every
            day, and the campaign follows the route rather than a single screen.
          </p>
        </Reveal>
      </div>

      {/* Desktop: pinned panel, imagery swaps with scroll */}
      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ height: `${chapters.length * 88}vh` }}
      >
        <div className="sticky top-[84px] h-[calc(100vh-84px)] overflow-hidden">
          {chapters.map((item, index) => (
            <div
              key={item.number}
              aria-hidden={index !== active}
              className="absolute inset-0 transition-opacity duration-[900ms] ease-premium"
              style={{ opacity: index === active ? 1 : 0 }}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/15" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/50" />
            </div>
          ))}

          <div className="shell relative flex h-full flex-col justify-end pb-20 pt-24">
            <div key={chapter.number} className="max-w-[560px] animate-fade-up">
              <div className="flex items-center gap-3">
                <span className="font-logo text-[0.75rem] font-bold tracking-[0.2em] text-brand-yellow">
                  {chapter.number}
                </span>
                <span className="h-px w-10 bg-brand-yellow/60" />
                <span className="font-display text-[0.66rem] uppercase tracking-[0.24em] text-white/65">
                  {chapter.label}
                </span>
              </div>
              <h3 className="mt-5 font-logo text-[clamp(1.9rem,3.2vw,2.85rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
                {chapter.title}
              </h3>
              <p className="mt-5 max-w-[450px] text-[1rem] leading-[1.65] text-white/75">
                {chapter.body}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {chapter.facts.map((fact) => (
                  <li
                    key={fact}
                    className="rounded-full border border-white/20 px-3.5 py-1.5 text-[0.72rem] text-white/75"
                  >
                    {fact}
                  </li>
                ))}
              </ul>
              <Link href={chapter.href} className="link-arrow mt-8 text-brand-yellow">
                Explore this channel
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="absolute bottom-20 right-[clamp(1.25rem,4vw,3.5rem)] flex items-end gap-4">
              <div className="h-[120px] w-[2px] bg-white/15">
                <div
                  className="w-full bg-brand-yellow transition-[height] duration-500 ease-premium"
                  style={{ height: `${Math.max(12, progress * 100)}%` }}
                />
              </div>
              <ol className="space-y-3">
                {chapters.map((item, index) => (
                  <li
                    key={item.number}
                    className={`font-display text-[0.64rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
                      index === active ? "text-brand-yellow" : "text-white/35"
                    }`}
                  >
                    {item.number} · {item.label}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: the same chapters, stacked */}
      <div className="shell space-y-10 pb-4 lg:hidden">
        {chapters.map((item) => (
          <article key={item.number}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] border border-white/10">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 font-logo text-[0.72rem] font-bold tracking-[0.2em] text-brand-yellow">
                {item.number}
              </span>
            </div>
            <p className="mt-5 font-display text-[0.64rem] uppercase tracking-[0.22em] text-white/50">
              {item.label}
            </p>
            <h3 className="mt-2 font-logo text-[1.35rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-[0.92rem] leading-[1.6] text-white/70">
              {item.body}
            </p>
            <Link href={item.href} className="link-arrow mt-5 text-brand-yellow">
              Explore this channel
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

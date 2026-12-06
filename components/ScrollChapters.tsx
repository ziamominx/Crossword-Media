import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
 * Three full-bleed image chapters that scroll past normally. Nothing is pinned
 * here: the page keeps moving while the imagery changes, so the reader is never
 * held in place against a static picture.
 */
export function ScrollChapters() {
  return (
    <section className="relative bg-navy">
      <div className="shell pb-2 pt-[clamp(3.5rem,6vw,6rem)]">
        <Reveal>
          <span className="eyebrow text-brand-yellow">Where brands meet people</span>
          <h2 className="mt-4 max-w-[720px] font-logo text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
            Three places. One continuous journey.
          </h2>
          <p className="mt-4 max-w-[520px] text-[0.98rem] leading-[1.65] text-white/65">
            The audience moves through these environments every day, and the
            campaign follows the route rather than a single screen.
          </p>
        </Reveal>
      </div>

      <div className="flex flex-col">
        {chapters.map((chapter) => (
          <article
            key={chapter.number}
            className="relative isolate flex min-h-[520px] items-end overflow-hidden sm:min-h-[560px] lg:min-h-[620px]"
          >
            <Image
              src={chapter.image}
              alt={chapter.alt}
              fill
              sizes="100vw"
              className="-z-10 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/20 to-transparent" />

            <div className="shell pb-12 pt-24 sm:pb-16 lg:pb-20">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="font-logo text-[0.75rem] font-bold tracking-[0.2em] text-brand-yellow">
                    {chapter.number}
                  </span>
                  <span className="h-px w-10 bg-brand-yellow/60" />
                  <span className="font-display text-[0.66rem] uppercase tracking-[0.24em] text-white/65">
                    {chapter.label}
                  </span>
                </div>
                <h3 className="mt-4 max-w-[560px] font-logo text-[clamp(1.7rem,3vw,2.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
                  {chapter.title}
                </h3>
                <p className="mt-4 max-w-[470px] text-[0.96rem] leading-[1.65] text-white/75">
                  {chapter.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {chapter.facts.map((fact) => (
                    <li
                      key={fact}
                      className="rounded-full border border-white/20 bg-navy/30 px-3.5 py-1.5 text-[0.72rem] text-white/80 backdrop-blur"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>
                <Link href={chapter.href} className="link-arrow mt-6 text-brand-yellow">
                  Explore this channel
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

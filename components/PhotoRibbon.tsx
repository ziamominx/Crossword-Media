import Image from "next/image";
import { Marquee } from "@/components/Marquee";

const shots = [
  {
    src: "/images/visuals/hero-terminal.jpg",
    label: "Railway environments",
    alt: "A glass railway terminal at dusk with an illuminated digital advertising totem",
  },
  {
    src: "/images/visuals/hero-flight.jpg",
    label: "In-flight media",
    alt: "An aircraft wing above a golden-hour cloudscape",
  },
  {
    src: "/images/visuals/tile-media.jpg",
    label: "Transit & platform",
    alt: "A modern express train waiting at a station platform in the evening",
  },
  {
    src: "/images/visuals/tile-digital.jpg",
    label: "Digital campaigns",
    alt: "A laptop showing campaign analytics beside a phone showing social content",
  },
  {
    src: "/images/visuals/tile-pr.jpg",
    label: "Interviews & podcasts",
    alt: "A broadcast microphone and headphones in a warm-lit studio",
  },
  {
    src: "/images/visuals/strip-award.jpg",
    label: "Award platforms",
    alt: "A golden trophy on a spotlit awards stage",
  },
  {
    src: "/images/visuals/industry-realestate.jpg",
    label: "Real estate",
    alt: "A contemporary property development photographed in warm light",
  },
  {
    src: "/images/visuals/strip-transit.jpg",
    label: "Outdoor & transit",
    alt: "Commuters walking through a station concourse lined with digital panels",
  },
];

/** Full-bleed ribbon of campaign imagery that loops without a seam. */
export function PhotoRibbon({ reverse = false }: { reverse?: boolean }) {
  return (
    <section
      aria-label="Crossword Media media environments"
      className="relative overflow-hidden border-y border-white/10 bg-navy-deep py-8 md:py-10"
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_right,#111d35_0%,transparent_8%,transparent_92%,#111d35_100%)]" />
      <Marquee duration={70} reverse={reverse}>
        {shots.map((shot) => (
          <figure
            key={shot.src}
            className="group relative h-[190px] w-[270px] shrink-0 overflow-hidden rounded-[10px] border border-white/10 sm:h-[230px] sm:w-[340px] lg:h-[290px] lg:w-[430px]"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(min-width: 1024px) 430px, (min-width: 640px) 340px, 270px"
              className="object-cover transition-transform duration-[1600ms] ease-premium group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/5 to-transparent" />
            <figcaption className="absolute bottom-4 left-4 font-display text-[0.64rem] uppercase tracking-[0.22em] text-white/85">
              {shot.label}
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}

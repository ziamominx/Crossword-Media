import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const photos = [
  {
    src: "/images/visuals/strip-transit.jpg",
    alt: "Commuters walking through a station concourse lined with digital advertising panels",
  },
  {
    src: "/images/visuals/strip-social.jpg",
    alt: "A phone showing a social post above a laptop with a growth chart",
  },
  {
    src: "/images/visuals/strip-award.jpg",
    alt: "A golden trophy on a spotlit awards stage",
  },
];

/** Dark band reinforcing that the three capabilities work as one brand. */
export function ConnectionStrip() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-navy-deep text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(245,185,0,0.08),transparent_55%)]" />
      <div className="shell relative pb-[clamp(3.25rem,5vw,4.75rem)] pt-[clamp(3.25rem,5.2vw,5rem)]">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="h-[4px] w-[46px] shrink-0 bg-brand-yellow" />
            <h2 className="font-logo text-[clamp(1.5rem,3vw,2.3rem)] font-extrabold tracking-[-0.03em] text-white">
              One brand. Multiple ways to connect.
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {photos.map((photo, index) => (
            <Reveal
              key={photo.src}
              delay={((index % 3) + 1) as 1 | 2 | 3}
            >
              <div className="group relative aspect-[16/10] overflow-hidden rounded-[10px] border border-white/10 bg-navy">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

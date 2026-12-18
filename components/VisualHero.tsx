import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const panels = [
  {
    src: "/images/visuals/hero-terminal.jpg",
    alt: "A glass railway terminal at dusk with an illuminated digital advertising totem",
    box: "left-0 top-[18%] h-[72%] w-[35%]",
    z: 10,
  },
  {
    src: "/images/visuals/hero-flight.jpg",
    alt: "An aircraft wing above a golden-hour cloudscape",
    box: "left-[27%] top-[4%] h-[90%] w-[35%]",
    z: 30,
  },
  {
    src: "/images/visuals/hero-social.jpg",
    alt: "A phone showing social content beside a broadcast microphone",
    box: "left-[56%] top-[10%] h-[82%] w-[46%]",
    z: 20,
  },
];

const clip = "polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)";

/** Full-bleed slanted photo collage: three panels running off the right edge. */
export function HeroCollage() {
  return (
    <div className="relative h-full w-full">
      {panels.map((panel) => (
        <div
          key={panel.src}
          className={`absolute ${panel.box}`}
          style={{ zIndex: panel.z }}
        >
          <div
            className="absolute inset-0 bg-brand-yellow/85"
            style={{ clipPath: clip }}
          />
          <div
            className="absolute inset-y-0 left-[3px] right-0 overflow-hidden"
            style={{ clipPath: clip }}
          >
            <Image
              src={panel.src}
              alt={panel.alt}
              fill
              priority
              sizes="(min-width: 1024px) 30vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/5 to-transparent" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function VisualHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(245,185,0,0.10),transparent_55%)]" />

      {/* Copy sits on the same shell margins as every other section */}
      <div className="shell relative z-10 flex flex-col justify-center pb-10 pt-[104px] sm:pt-[116px] lg:min-h-[max(480px,calc(100svh-210px))] lg:pb-20 lg:pt-24">
        <div className="lg:max-w-[600px]">
          <Reveal>
            <h1 className="font-logo text-[clamp(2.3rem,3.95vw,3.9rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-white">
              Connecting Brands.
              <br />
              <span className="text-brand-yellow">Creating Impact.</span>
            </h1>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 max-w-[430px] text-[1rem] leading-[1.6] text-white/80 md:text-[1.06rem]">
              Media platforms, digital campaigns and brand experiences —
              connected around your business goals.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/services" className="btn-primary">
                Explore Services
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-outline">
                Discuss a Campaign
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Collage: centred band inside the hero, flush to the right edge on desktop */}
      <div className="relative h-[260px] px-[clamp(1.25rem,4vw,3.5rem)] pb-8 sm:h-[340px] lg:pointer-events-none lg:absolute lg:bottom-[44px] lg:right-0 lg:top-[104px] lg:z-0 lg:h-auto lg:w-[52vw] lg:max-w-[940px] lg:px-0 lg:pb-0">
        <HeroCollage />
      </div>

      {/* Yellow arc sweeping across the foot of the hero */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[92px] overflow-hidden">
        <div className="absolute left-1/2 top-[20px] h-[260px] w-[134%] -translate-x-1/2 rounded-[50%] border-t-[3px] border-brand-yellow/80" />
      </div>
    </section>
  );
}

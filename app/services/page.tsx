import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CtaBand } from "@/components/CtaBand";
import { ContentIcon } from "@/components/icons";
import { servicePath, verticals } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services — Connecting Audiences, Digital & Social Media, Brands & Influencers",
  description:
    "Explore Crossword Media's three connected capabilities: Connecting Audiences, Digital & Social Media, and Brands & Influencers.",
  path: "/services",
});

const principles = [
  {
    step: "01",
    title: "Objective first",
    description: "The business outcome defines the media, not the other way round.",
  },
  {
    step: "02",
    title: "Relevant presence",
    description: "The right environment matters as much as the right message.",
  },
  {
    step: "03",
    title: "One connected idea",
    description: "Formats and channels reinforce a single point of view.",
  },
  {
    step: "04",
    title: "Honest reporting",
    description: "We report what the data shows, and say what it cannot.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Crossword Media | Services"
        title={
          <>
            Three capabilities.
            <br />
            One integrated
          </>
        }
        accent="partner."
        description="Connecting Audiences, Digital & Social Media, and Brands & Influencers — planned together around a single commercial objective."
        image="/images/airport.jpg"
        imageAlt="Golden hour light across an airport departure hall"
        crumbs={[{ name: "Services", path: "/services" }]}
        cta="Discuss your requirements"
      />

      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Our services"
            title={
              <>
                Choose a capability,
                <br />
                or connect all three.
              </>
            }
            description="Most strong campaigns use more than one. Connecting Audiences, Digital & Social Media and Brands & Influencers are designed to work as a system — a single idea carried across physical media, digital channels and public conversation."
          />

          <div className="mt-16 space-y-6">
            {verticals.map((vertical, index) => (
              <Reveal key={vertical.slug} delay={((index % 3) + 1) as 1 | 2 | 3}>
                <article className="group relative grid overflow-hidden border border-ink/10 bg-white transition-[transform,border-color,box-shadow] duration-500 ease-premium hover:-translate-y-1 hover:border-brand-yellow/50 hover:shadow-lift lg:grid-cols-12">
                  <Link
                    href={vertical.path}
                    className="absolute inset-0 z-20"
                    aria-label={vertical.title}
                  />
                  <div className="relative aspect-[16/10] overflow-hidden lg:col-span-5 lg:aspect-auto lg:min-h-[380px]">
                    <Image
                      src={vertical.cardImage}
                      alt={vertical.cardImageAlt}
                      fill
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                    <span className="absolute left-5 top-5 font-display text-[0.68rem] tracking-[0.22em] text-brand-yellow">
                      {vertical.number}
                    </span>
                  </div>

                  <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-display text-[1.5rem] font-medium uppercase leading-tight tracking-[-0.02em] text-navy md:text-[1.9rem]">
                          {vertical.title}
                        </h2>
                        <p className="mt-2 font-display text-[0.68rem] uppercase tracking-[0.16em] text-brand-yellow">
                          {vertical.tagline}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-all duration-500 ease-premium group-hover:border-brand-yellow group-hover:bg-brand-yellow">
                        <ArrowUpRight className="h-4 w-4 text-navy transition-transform duration-500 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <p className="mt-5 max-w-xl text-[0.94rem] leading-relaxed text-ink/60">
                      {vertical.summary}
                    </p>

                    <ul className="relative z-30 mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/10 pt-5">
                      {vertical.capabilities.map((capability) => (
                        <li key={capability.slug}>
                          <Link
                            href={servicePath(vertical.slug, capability.slug)}
                            className="flex items-center gap-2 py-0.5 text-[0.8rem] text-ink/55 transition-colors hover:text-navy"
                          >
                            <ContentIcon
                              name={capability.icon}
                              className="h-3.5 w-3.5 text-navy/40"
                            />
                            {capability.name}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <span className="link-arrow mt-6 text-navy">
                      Explore {vertical.shortTitle === "Audiences" ? "connecting audiences" : vertical.shortTitle === "Digital" ? "digital solutions" : "brand influence"}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="shell">
          <SectionHeading
            eyebrow="How we plan"
            tone="light"
            title={
              <>
                The same discipline,
                <br />
                whichever channel.
              </>
            }
          />
          <ProcessTimeline steps={principles} tone="light" />
        </div>
      </section>

      <CtaBand
        title={["Not sure which capability", "you need? Start"]}
        accent="here."
        description="Describe the objective and the audience. We will recommend the channels that make sense — including the ones that don't."
        primaryLabel="Talk to the team"
        image="/images/hero-transit.jpg"
      />
    </>
  );
}

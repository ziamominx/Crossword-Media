import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Work — Campaigns & Capability Demonstrations",
  description:
    "Explore how media, digital platforms, content and brand experiences come together. Projects are clearly labelled capability demonstrations until verified client case studies are supplied.",
  path: "/our-work",
  image: "/images/digital-studio.jpg",
});

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Crossword Media | Selected work"
        title={
          <>
            Work that connects.
            <br />
            Campaigns that
          </>
        }
        accent="matter."
        description="Media, digital, content and brand experiences are most effective when they are planned as one idea. These examples show how that structure comes together."
        image="/images/digital-studio.jpg"
        imageAlt="A creative studio desk with monitors showing campaign work"
        crumbs={[{ name: "Our Work", path: "/our-work" }]}
        cta="Discuss a similar brief"
      />

      <section className="section bg-white">
        <div className="shell">
          <PortfolioGrid />

          <Reveal>
            <div className="mt-16 border-t border-ink/10 pt-8">
              <p className="max-w-2xl text-[0.85rem] leading-relaxed text-ink/45">
                Each project detail page documents the objective, challenge, strategy,
                services and execution structure used in the demonstration. No
                performance figures, audience statistics or client outcomes are
                claimed.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={["Your campaign", "could be"]}
        accent="next."
        description="Bring us a business objective and an audience. We will show you how the pieces could connect."
        primaryLabel="Start a project"
        secondaryLabel="Explore our services"
        image="/images/hero-transit.jpg"
      />
    </>
  );
}

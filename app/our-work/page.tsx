import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Work — Campaigns & Capability Demonstrations",
  description:
    "Explore how media, digital platforms, content and brand experiences come together for real brands.",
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

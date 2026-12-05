import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SponsorSpotlight } from "@/components/SponsorSpotlight";
import { VisualHero } from "@/components/VisualHero";
import { CapabilityTiles } from "@/components/CapabilityTiles";
import { ConnectionStrip } from "@/components/ConnectionStrip";
import { ApproachBand } from "@/components/ApproachBand";
import { CampaignCta } from "@/components/CampaignCta";
import { buildMetadata, organisationSchema, websiteSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Crossword Media — Integrated Media & Brand Solutions",
  description:
    "Crossword Media connects brands with audiences through media platforms, digital campaigns and brand experiences — planned around a single objective.",
  path: "/",
  image: "/images/visuals/strip-transit.jpg",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organisationSchema()} />
      <JsonLd data={websiteSchema()} />

      <VisualHero />
      <CapabilityTiles />
      <ConnectionStrip />
      <ApproachBand />
      <SponsorSpotlight />
      <CampaignCta />
    </>
  );
}

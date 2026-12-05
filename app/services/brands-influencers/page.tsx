import type { Metadata } from "next";
import { ServiceVerticalPage } from "@/components/ServiceVerticalPage";
import { verticals } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const vertical =
  verticals.find((item) => item.slug === "pr-content-brand-influence") ??
  verticals[2];

export const metadata: Metadata = buildMetadata({
  title: "Brands & Influencers — Content That Builds Influence",
  description:
    "Interviews, public relations, podcasts, personal branding, award events and celebrity integration, built to earn credibility instead of buying attention.",
  path: "/services/brands-influencers",
  image: "/brand/pr-brand-influence.webp",
});

export default function BrandsInfluencersPage() {
  return <ServiceVerticalPage vertical={vertical} />;
}

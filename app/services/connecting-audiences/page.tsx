import type { Metadata } from "next";
import { ServiceVerticalPage } from "@/components/ServiceVerticalPage";
import { verticals } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const vertical =
  verticals.find((item) => item.slug === "connecting-audiences") ?? verticals[0];

export const metadata: Metadata = buildMetadata({
  title: "Connecting Audiences — Media & Advertising That Moves Brands Forward",
  description:
    "Railway, in-flight, in-train, platform, outdoor and transit media environments that connect brands with audiences on the move.",
  path: "/services/connecting-audiences",
  image: "/brand/media-advertising.webp",
});

export default function ConnectingAudiencesPage() {
  return <ServiceVerticalPage vertical={vertical} />;
}

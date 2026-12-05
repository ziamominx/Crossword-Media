import type { Metadata } from "next";
import { ServiceVerticalPage } from "@/components/ServiceVerticalPage";
import { verticals } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

const vertical =
  verticals.find((item) => item.slug === "digital-performance") ?? verticals[1];

export const metadata: Metadata = buildMetadata({
  title: "Digital & Social Media — End-to-End Solutions for Brands",
  description:
    "Social media, digital media, performance campaigns, brand integration and influencer marketing, planned around a defined objective and reported honestly.",
  path: "/services/digital-social-media",
  image: "/brand/digital-performance.webp",
});

export default function DigitalSocialMediaPage() {
  return <ServiceVerticalPage vertical={vertical} />;
}

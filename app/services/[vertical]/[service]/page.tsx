import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { getVerticalService, serviceRoutes } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ vertical: string; service: string }> };

export function generateStaticParams() {
  return serviceRoutes;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { vertical: verticalSlug, service: serviceSlug } = await params;
  const found = getVerticalService(verticalSlug, serviceSlug);
  if (!found) return {};
  return buildMetadata({
    title: `${found.service.name} — ${found.vertical.title}`,
    description: found.service.short,
    path: `/services/${verticalSlug}/${serviceSlug}`,
    image: found.service.image,
  });
}

export default async function ServicePage({ params }: Params) {
  const { vertical: verticalSlug, service: serviceSlug } = await params;
  const found = getVerticalService(verticalSlug, serviceSlug);
  if (!found) notFound();
  return <ServiceDetailPage {...found} />;
}

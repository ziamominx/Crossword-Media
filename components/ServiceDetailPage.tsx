import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { ServiceItem, Vertical } from "@/content/services";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { ContentIcon } from "@/components/icons";
import { site } from "@/content/site";

/**
 * Individual service page. One document per capability, generated from the same
 * typed content collection the vertical pages use.
 */
export function ServiceDetailPage({
  vertical,
  service,
  index,
}: {
  vertical: Vertical;
  service: ServiceItem;
  index: number;
}) {
  const siblings = vertical.capabilities.filter((item) => item.slug !== service.slug);
  const path = `/services/${vertical.slug}/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    category: vertical.title,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    url: new URL(path, site.url).toString(),
    isPartOf: {
      "@type": "Service",
      name: vertical.title,
      url: new URL(vertical.path, site.url).toString(),
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      <PageHero
        eyebrow={`${vertical.title} | Capability ${String(index + 1).padStart(2, "0")}`}
        title={<span className="block">{service.name}</span>}
        description={service.short}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: vertical.title, path: vertical.path },
          { name: service.name, path },
        ]}
        cta={`Discuss ${service.name.toLowerCase()}`}
        ctaHref={`/contact?service=${encodeURIComponent(service.name)}`}
      />

      {/* Scope */}
      <section className="section bg-white">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <ContentIcon name={service.icon} className="h-5 w-5 text-brand-yellow" />
              <p className="eyebrow text-navy/50">
                {vertical.number} — {vertical.shortTitle}
              </p>
            </div>
            <h2 className="mt-7 font-display text-[1.9rem] font-medium uppercase leading-[1.05] tracking-[-0.025em] text-navy md:text-[2.5rem]">
              What this <span className="text-brand-yellow">covers.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-[1rem] leading-[1.8] text-ink/65">
              {service.description}
            </p>

            <ul className="mt-10 grid border-t border-ink/10 sm:grid-cols-2">
              {service.formats.map((format, formatIndex) => (
                <li
                  key={format}
                  className="flex gap-4 border-b border-ink/10 py-4 sm:odd:pr-8"
                >
                  <span className="font-display text-[0.62rem] tracking-[0.18em] text-brand-yellow">
                    {String(formatIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-ink/70">
                    <Check className="mt-[0.3em] h-3.5 w-3.5 shrink-0 text-navy/35" strokeWidth={2} />
                    {format}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={2}>
              <div className="border border-ink/10 bg-mist p-7 md:p-8">
                <p className="eyebrow text-navy/60">At a glance</p>
                <dl className="mt-6 space-y-5">
                  <div className="border-b border-ink/10 pb-5">
                    <dt className="text-[0.64rem] uppercase tracking-[0.2em] text-ink/40">
                      Capability
                    </dt>
                    <dd className="mt-1.5 font-display text-[0.98rem] text-navy">
                      {service.name}
                    </dd>
                  </div>
                  <div className="border-b border-ink/10 pb-5">
                    <dt className="text-[0.64rem] uppercase tracking-[0.2em] text-ink/40">
                      Part of
                    </dt>
                    <dd className="mt-1.5">
                      <Link
                        href={vertical.path}
                        className="inline-flex items-center gap-2 font-display text-[0.98rem] text-navy transition-colors hover:text-brand-yellow"
                      >
                        {vertical.title}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.64rem] uppercase tracking-[0.2em] text-ink/40">
                      Planning
                    </dt>
                    <dd className="mt-1.5 font-display text-[0.98rem] text-navy">
                      Built to the campaign brief
                    </dd>
                  </div>
                </dl>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.name)}`}
                  className="btn-dark mt-7 w-full"
                >
                  Enquire about this service
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="section relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Where it fits"
            tone="light"
            title={
              <>
                Typical
                <br />
                applications.
              </>
            }
            description="Illustrations of how this capability is used. They are not descriptions of completed client work."
          />

          <div className="mt-12 grid border-l border-t border-white/10 md:grid-cols-3">
            {service.applications.map((application, applicationIndex) => (
              <Reveal
                key={application}
                delay={((applicationIndex % 3) + 1) as 1 | 2 | 3}
              >
                <div className="flex h-full flex-col border-b border-r border-white/10 p-7">
                  <span className="font-display text-[0.64rem] tracking-[0.22em] text-brand-yellow">
                    {String(applicationIndex + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-4 font-display text-[1.1rem] font-medium uppercase leading-snug tracking-[0.01em]">
                    {application}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href={vertical.path}
              className="link-arrow text-brand-yellow"
            >
              Back to {vertical.title}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/industries"
              className="text-[0.72rem] uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-white"
            >
              See industry approaches
            </Link>
          </div>
        </div>
      </section>

      {/* Campaign visual — full width, uncropped */}
      <section className="bg-navy">
        <figure>
          <Image
            src={vertical.board.src}
            alt={vertical.board.alt}
            width={1600}
            height={632}
            sizes="100vw"
            className="h-auto w-full"
          />
          <figcaption className="shell flex items-center justify-between gap-4 border-t border-white/10 bg-navy-deep py-3 text-[0.62rem] uppercase tracking-[0.18em] text-white/40">
            <span>
              {service.name} — {vertical.title} campaign visual
            </span>
            <span className="hidden sm:inline">Crossword Media</span>
          </figcaption>
        </figure>
      </section>

      {/* Process */}
      <section className="section bg-mist">
        <div className="shell">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                A clear process.
                <br />
                No guesswork.
              </>
            }
            description={`${service.name} is planned as part of a wider campaign, so every format supports the same objective.`}
          />
          <ProcessTimeline steps={vertical.process} tone="light" />
        </div>
      </section>

      {/* Related capabilities */}
      <section className="section bg-white">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Related capabilities"
              title={
                <>
                  Works well
                  <br />
                  with.
                </>
              }
              size="md"
            />
            <Link href="/services" className="link-arrow text-navy">
              All services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siblings.map((item, siblingIndex) => (
              <Reveal
                key={item.slug}
                delay={((siblingIndex % 3) + 1) as 1 | 2 | 3}
              >
                <Link
                  href={`/services/${vertical.slug}/${item.slug}`}
                  className="group flex h-full flex-col border border-ink/10 p-6 transition-all duration-300 hover:border-navy/25 hover:bg-mist"
                >
                  <div className="flex items-center justify-between">
                    <ContentIcon name={item.icon} className="h-5 w-5 text-brand-yellow" />
                    <ArrowUpRight className="h-4 w-4 text-navy/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy" />
                  </div>
                  <h3 className="mt-5 font-display text-[1.05rem] font-medium uppercase leading-snug tracking-[-0.01em] text-navy">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-ink/55">
                    {item.short}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={vertical.closing.headline}
        accent={vertical.closing.accent}
        description={`Tell us about the objective behind ${service.name.toLowerCase()}. We will recommend the formats that make sense for it.`}
        primaryLabel={vertical.closing.label}
        primaryHref={`/contact?service=${encodeURIComponent(service.name)}`}
        secondaryLabel={`Explore ${vertical.title}`}
        secondaryHref={vertical.path}
        image={vertical.cardImage}
      />
    </>
  );
}

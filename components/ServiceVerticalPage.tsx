import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { servicePath, verticals, type Vertical } from "@/content/services";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { ContentIcon } from "@/components/icons";
import { industries } from "@/content/industries";
import { site } from "@/content/site";

/**
 * The template behind the three dedicated top-level pages. Each one opens with
 * the brand board supplied for that business, full width and uncropped, followed
 * by the page's own headline and capability list.
 */
export function ServiceVerticalPage({ vertical }: { vertical: Vertical }) {
  const otherVerticals = verticals.filter((item) => item.slug !== vertical.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: vertical.title,
    serviceType: vertical.title,
    description: vertical.summary,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    url: new URL(vertical.path, site.url).toString(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${vertical.title} capabilities`,
      itemListElement: vertical.capabilities.map((capability) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: capability.name },
      })),
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      {/* Supplied board — start of the page, full width, uncropped */}
      <section className="relative bg-navy-deep">
        <div className="pt-[76px] lg:pt-[84px]" aria-hidden="true" />
        <Image
          src={vertical.board.src}
          alt={vertical.board.alt}
          width={1600}
          height={632}
          sizes="100vw"
          priority
          className="h-auto w-full"
        />
      </section>

      {/* Page intro */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="shell relative pb-16 pt-14 md:pb-20 md:pt-20">
          <div className="max-w-4xl">
            <p className="eyebrow text-brand-yellow">{vertical.hero.eyebrow}</p>
            <h1 className="mt-6 text-display-xl font-medium uppercase">
              {vertical.hero.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block text-brand-yellow">{vertical.hero.accent}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-white/65 md:text-[1.12rem]">
              {vertical.hero.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(vertical.title)}`}
                className="btn-primary"
              >
                {vertical.hero.cta}
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-outline">
                All services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-8 sm:grid-cols-3 lg:grid-cols-6">
            {vertical.capabilities.map((capability) => (
              <Link
                key={capability.slug}
                href={servicePath(vertical.slug, capability.slug)}
                className="group flex items-center gap-2 text-[0.8rem] leading-snug text-white/60 transition-colors hover:text-brand-yellow"
              >
                <ContentIcon
                  name={capability.icon}
                  className="h-4 w-4 shrink-0 text-brand-yellow/70"
                />
                {capability.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section bg-white">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Service overview"
              title={
                <>
                  {vertical.overview.headline.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </>
              }
            />
            <div className="mt-8 max-w-2xl space-y-5 text-[1rem] leading-[1.8] text-ink/65">
              {vertical.overview.paragraphs.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={2}>
              <div className="border border-ink/10 bg-mist p-7 md:p-8">
                <p className="eyebrow text-navy/60">At a glance</p>
                <dl className="mt-6 space-y-5">
                  {vertical.overview.facts.map((fact) => (
                    <div key={fact.label} className="border-b border-ink/10 pb-5 last:border-0 last:pb-0">
                      <dt className="text-[0.64rem] uppercase tracking-[0.2em] text-ink/40">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 font-display text-[0.98rem] text-navy">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={`/contact?service=${encodeURIComponent(vertical.title)}`}
                  className="btn-dark mt-7 w-full"
                >
                  {vertical.hero.cta}
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section border-t border-ink/10 bg-mist">
        <div className="shell">
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                {vertical.capabilities.length} disciplines.
                <br />
                One coordinated approach.
              </>
            }
            description="Each capability is planned as part of the wider campaign, so formats and channels reinforce one idea rather than compete for attention."
          />

          <div className="mt-16 space-y-20 md:space-y-28">
            {vertical.capabilities.map((capability, index) => (
              <div
                key={capability.slug}
                id={capability.slug}
                className="scroll-mt-28"
              >
                <div
                  className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-14 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <Reveal className="lg:col-span-5">
                    <div className="group relative aspect-[4/3] overflow-hidden bg-navy">
                      <Image
                        src={capability.image}
                        alt={capability.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                      <span className="absolute left-5 top-5 font-display text-[0.66rem] tracking-[0.22em] text-brand-yellow">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Reveal>

                  <div className="lg:col-span-7">
                    <Reveal delay={1}>
                      <div className="flex items-center gap-3">
                        <ContentIcon
                          name={capability.icon}
                          className="h-5 w-5 text-brand-yellow"
                        />
                        <p className="font-display text-[0.64rem] uppercase tracking-[0.22em] text-ink/40">
                          {capability.short}
                        </p>
                      </div>
                      <h3 className="mt-3 font-display text-[1.6rem] font-medium uppercase leading-tight tracking-[-0.02em] text-navy md:text-[2rem]">
                        {capability.name}
                      </h3>
                      <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink/60">
                        {capability.description}
                      </p>
                    </Reveal>

                    <div className="mt-7 grid gap-7 sm:grid-cols-2">
                      <Reveal delay={2}>
                        <p className="font-display text-[0.62rem] uppercase tracking-[0.2em] text-ink/40">
                          {vertical.slug === "digital-performance"
                            ? "Scope"
                            : "Formats & possibilities"}
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {capability.formats.map((format) => (
                            <li
                              key={format}
                              className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink/65"
                            >
                              <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-yellow" />
                              {format}
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                      <Reveal delay={3}>
                        <p className="font-display text-[0.62rem] uppercase tracking-[0.2em] text-ink/40">
                          Typical applications
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {capability.applications.map((application) => (
                            <li
                              key={application}
                              className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink/65"
                            >
                              <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-navy/25" />
                              {application}
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                    </div>

                    <Reveal delay={3}>
                      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                        <Link
                          href={servicePath(vertical.slug, capability.slug)}
                          className="link-arrow text-navy"
                        >
                          View the {capability.name} page
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(capability.name)}`}
                          className="text-[0.72rem] uppercase tracking-[0.18em] text-ink/45 transition-colors hover:text-navy"
                        >
                          Enquire
                        </Link>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 flex items-start gap-3 border border-ink/10 bg-white p-5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy/40" />
              <p className="text-[0.8rem] leading-relaxed text-ink/50">
                Availability, inventory, permissions and geographic coverage are
                confirmed per campaign. Nothing on this page should be read as a claim
                of ownership over any advertising platform, network or partnership.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The other two dedicated pages */}
      <section className="section border-t border-ink/10 bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="More from Crossword Media"
            size="md"
            title={
              <>
                The other two
                <br />
                dedicated pages.
              </>
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {otherVerticals.map((item) => (
              <Link
                key={item.slug}
                href={item.path}
                className="group flex h-full flex-col border border-ink/10 p-7 transition-[transform,border-color,background-color] duration-500 ease-premium hover:-translate-y-1 hover:border-brand-yellow/50 hover:bg-mist"
              >
                <span className="font-display text-[0.66rem] tracking-[0.22em] text-brand-yellow">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-[1.2rem] font-medium uppercase leading-snug tracking-[-0.01em] text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-[0.88rem] leading-relaxed text-ink/55">
                  {item.summary}
                </p>
                <span className="link-arrow mt-6 text-navy">
                  Visit the page
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign applications */}
      <section className="section relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Campaign applications"
            tone="light"
            title={
              <>
                Built around the objective,
                <br />
                not the format.
              </>
            }
            description="Examples of the campaign objectives this page can support. They are illustrations of application, not descriptions of completed work."
          />

          <div className="mt-14 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {vertical.campaignApplications.map((application, index) => (
              <Reveal key={application.title} delay={((index % 3) + 1) as 1 | 2 | 3}>
                <div className="group flex h-full flex-col border-b border-r border-white/10 p-7 transition-colors duration-500 hover:bg-white/[0.04]">
                  <span className="font-display text-[0.64rem] tracking-[0.22em] text-brand-yellow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-[1.05rem] font-medium uppercase tracking-[0.01em] text-white">
                    {application.title}
                  </h3>
                  <p className="mt-2.5 text-[0.86rem] leading-relaxed text-white/50">
                    {application.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section bg-white">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={`Why ${vertical.shortTitle === "Audiences" ? "connecting audiences" : vertical.shortTitle === "Digital" ? "digital & social media" : "brand influence"}`}
              title={
                <>
                  A considered
                  <br />
                  way to be
                  <br />
                  visible.
                </>
              }
            />
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {vertical.why.map((item, index) => (
                <Reveal key={item.title} delay={((index % 2) + 1) as 1 | 2}>
                  <div className="border-t border-navy/15 pt-5">
                    <h3 className="font-display text-[1rem] font-medium uppercase tracking-[0.01em] text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink/55">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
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
          />
          <ProcessTimeline steps={vertical.process} tone="light" />
        </div>
      </section>

      {/* Industries */}
      <section className="section border-t border-ink/10 bg-white">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries"
              title={
                <>
                  Relevant across
                  <br />
                  categories.
                </>
              }
              size="md"
            />
            <Link href="/industries" className="link-arrow text-navy">
              See how we approach each industry
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries#${industry.slug}`}
                className="group inline-flex items-center gap-2 border border-ink/15 px-4 py-2.5 text-[0.82rem] text-ink/65 transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white"
              >
                <ContentIcon
                  name={industry.icon}
                  className="h-4 w-4 text-brand-yellow"
                />
                {industry.name}
              </Link>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-[0.8rem] leading-relaxed text-ink/40">
            Category relevance is not a claim of prior experience. Client
            relationships are published only with written approval.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="section bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Questions"
              title={
                <>
                  Straight
                  <br />
                  answers.
                </>
              }
              size="md"
            />
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-ink/55">
              Anything not covered here? Send a brief and the team will respond with
              a considered view.
            </p>
            <Link
              href={`/contact?service=${encodeURIComponent(vertical.title)}`}
              className="link-arrow mt-6 text-navy"
            >
              Ask a question
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={vertical.faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title={vertical.closing.headline}
        accent={vertical.closing.accent}
        description="Share your objective, audience and timing. We will come back with a considered recommendation — not a generic package."
        primaryLabel={vertical.closing.label}
        secondaryLabel="Explore all services"
        secondaryHref="/services"
        image={vertical.cardImage}
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { IndustriesGrid } from "@/components/IndustriesGrid";
import { ProjectCard } from "@/components/ProjectCard";
import { ArticleCard } from "@/components/ArticleCard";
import { CtaBand } from "@/components/CtaBand";
import { verticals, servicePath } from "@/content/services";
import { projects } from "@/content/work";
import { articles } from "@/content/insights";
import { philosophyStatement } from "@/content/trust";
import { buildMetadata, organisationSchema, websiteSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Crossword Media — Integrated Media & Brand Solutions",
  description:
    "Crossword Media connects brands with audiences through Connecting Audiences media, Digital & Social Media and Brands & Influencers — planned around a single objective.",
  path: "/",
  image: "/images/hero-transit.jpg",
});

const steps = [
  {
    step: "01",
    title: "Understand",
    description: "Brief, audience, geography, timing and budget.",
  },
  {
    step: "02",
    title: "Strategise",
    description: "Channels and formats selected around the objective.",
  },
  {
    step: "03",
    title: "Create",
    description: "One idea adapted across every environment and platform.",
  },
  {
    step: "04",
    title: "Report",
    description: "Honest measurement against the agreed plan.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={organisationSchema()} />
      <JsonLd data={websiteSchema()} />

      {/* Hero */}
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/hero-transit.jpg"
          alt="A modern railway platform at dusk with illuminated digital displays and commuters in motion"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60 animate-slow-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy/60" />
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />

        <div className="shell relative w-full pb-16 pt-[150px] md:pb-24 md:pt-[210px]">
          <Reveal>
            <p className="eyebrow text-brand-yellow">
              Integrated media &amp; brand solutions
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-7 max-w-4xl text-display-lg font-logo font-extrabold uppercase tracking-[-0.04em]">
              Connecting brands.
              <br />
              <span className="text-brand-yellow">Creating impact.</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-white/65 md:text-[1.12rem]">
              Three connected capabilities — Connecting Audiences, Digital &amp;
              Social Media, and Brands &amp; Influencers — planned together around a
              single commercial objective.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/services" className="btn-primary">
                Explore our services
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-outline">
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">
            {verticals.map((vertical) => (
              <Link
                key={vertical.slug}
                href={vertical.path}
                className="group flex items-center justify-between gap-3 text-white/70 transition-colors hover:text-brand-yellow"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-[0.62rem] tracking-[0.22em] text-brand-yellow">
                    {vertical.number}
                  </span>
                  <span className="font-display text-[0.88rem] uppercase tracking-[0.06em]">
                    {vertical.title}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 opacity-50 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section bg-white">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={philosophyStatement.eyebrow}
              title={
                <>
                  A point of view.
                  <br />
                  Placed with
                  <br />
                  purpose.
                </>
              }
            />
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-[1.45rem] font-medium leading-snug tracking-[-0.02em] text-navy md:text-[1.9rem]">
                “{philosophyStatement.quote}”
              </p>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-ink/60">
                {philosophyStatement.body}
              </p>
            </Reveal>
            <Reveal delay={2}>
              <Link href="/about" className="link-arrow mt-8 text-navy">
                More about Crossword Media
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Three main pages */}
      <section
        id="capabilities"
        className="section border-t border-ink/10 bg-mist"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="Our three capabilities"
            title={
              <>
                Three majors.
                <br />
                One connected partner.
              </>
            }
            description="Choose the capability that fits the objective, or connect all three. Each one has its own dedicated page."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {verticals.map((vertical, index) => (
              <Reveal
                key={vertical.slug}
                delay={((index % 3) + 1) as 1 | 2 | 3}
              >
                <article className="group flex h-full flex-col overflow-hidden border border-ink/10 bg-white transition-colors duration-500 hover:border-navy/25">
                  <Link
                    href={vertical.path}
                    className="relative block aspect-[16/10] overflow-hidden"
                    aria-label={`Visit ${vertical.title}`}
                  >
                    <Image
                      src={vertical.cardImage}
                      alt={vertical.cardImageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                    <span className="absolute left-5 top-5 font-display text-[0.66rem] tracking-[0.22em] text-brand-yellow">
                      {vertical.number}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-[1.3rem] font-medium uppercase leading-tight tracking-[-0.02em] text-navy">
                      {vertical.title}
                    </h3>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-ink/55">
                      {vertical.summary}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-ink/10 pt-5">
                      {vertical.capabilities.slice(0, 4).map((capability) => (
                        <li key={capability.slug}>
                          <Link
                            href={servicePath(vertical.slug, capability.slug)}
                            className="text-[0.78rem] text-ink/50 transition-colors hover:text-navy"
                          >
                            {capability.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={vertical.path}
                      className="btn-outline-dark mt-7 w-full"
                    >
                      Explore {vertical.title}
                      <ArrowRight className="btn-arrow h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-navy text-white">
        <div className="shell">
            <SectionHeading
              eyebrow="How we work"
              tone="light"
              title={
                <>
                  A clear process.
                  <br />
                  No guesswork.
                </>
              }
              description="Every engagement follows the same discipline, whichever capability or combination of capabilities is involved."
            />
          <ProcessTimeline steps={steps} tone="light" />
        </div>
      </section>

      {/* Industries */}
      <section className="section bg-white">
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
          <IndustriesGrid />
        </div>
      </section>

      {/* Selected work */}
      <section className="section border-t border-ink/10 bg-mist">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our work"
              title={
                <>
                  Frameworks for
                  <br />
                  the work we do.
                </>
              }
              size="md"
            />
            <Link href="/our-work" className="link-arrow text-navy">
              View all work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="section bg-white">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Insights"
              title={
                <>
                  Thinking that
                  <br />
                  informs the work.
                </>
              }
              size="md"
            />
            <Link href="/insights" className="link-arrow text-navy">
              Read all insights
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={["Ready to connect", "with your"]}
        accent="audience?"
        description="Share your objective, audience and timing. We will come back with a considered recommendation — not a generic package."
        primaryLabel="Start a conversation"
        secondaryLabel="Explore all services"
        image="/images/airport.jpg"
      />
    </>
  );
}

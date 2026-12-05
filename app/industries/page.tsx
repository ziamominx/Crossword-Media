import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { IndustryTiles } from "@/components/IndustryTiles";
import { ContentIcon } from "@/components/icons";
import { industries } from "@/content/industries";
import { findServiceByName, servicePath } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries — A Connected Approach for Every Sector",
  description:
    "Different industries have different audiences and communication requirements. Explore how Crossword Media approaches real estate, BFSI, travel, healthcare, consumer, education and technology.",
  path: "/industries",
  image: "/images/airport.jpg",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Crossword Media | Industries"
        title={
          <>
            Every industry.
            <br />
            A different audience.
            <br />
          </>
        }
        accent="A connected approach."
        description="Different industries have different audiences, challenges and communication requirements. We start with the business context, then choose the media."
        image="/images/airport.jpg"
        imageAlt="Travellers moving through a sunlit airport terminal"
        crumbs={[{ name: "Industries", path: "/industries" }]}
        cta="Discuss your sector"
      />

      <IndustryTiles />

      <section className="border-b border-ink/10 bg-white py-14">
        <div className="shell grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-navy/60">How we approach a sector</p>
            <p className="mt-5 max-w-2xl font-display text-[1.35rem] font-medium leading-snug tracking-[-0.02em] text-navy md:text-[1.6rem]">
              Understand the buying decision first. The media and message follow from
              it — not the other way around.
            </p>
          </div>
          <div className="md:col-span-5 md:pl-8">
            <p className="text-[0.9rem] leading-relaxed text-ink/55">
              The approaches below are frameworks for relevant communication, not
              claims of prior client experience. Any client relationship or sector
              case study is published only after written approval.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-white">
        {industries.map((industry, index) => (
          <section
            key={industry.slug}
            id={industry.slug}
            className={`scroll-mt-24 border-b border-ink/10 py-16 md:py-20 ${
              index % 2 === 0 ? "bg-white" : "bg-mist/60"
            }`}
          >
            <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-ink/15 bg-white">
                    <ContentIcon name={industry.icon} className="h-5 w-5 text-navy" />
                  </span>
                  <div>
                    <span className="font-display text-[0.62rem] tracking-[0.22em] text-brand-yellow">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-1 font-display text-[1.4rem] font-medium uppercase leading-tight tracking-[-0.02em] text-navy md:text-[1.6rem]">
                      {industry.name}
                    </h2>
                  </div>
                </div>

                <div className="mt-6 border-t border-ink/10 pt-5">
                  <p className="font-display text-[0.62rem] uppercase tracking-[0.2em] text-ink/40">
                    Relevant services
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {industry.services.map((service) => {
                      const match = findServiceByName(service);
                      const chip =
                        "block border border-ink/15 bg-white px-2.5 py-1.5 text-[0.72rem] text-ink/60";
                      return (
                        <li key={service}>
                          {match ? (
                            <Link
                              href={servicePath(match.vertical.slug, match.service.slug)}
                              className={`${chip} transition-colors hover:border-navy/40 hover:text-navy`}
                            >
                              {service}
                            </Link>
                          ) : (
                            <span className={chip}>{service}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-8">
                <Reveal>
                  <p className="max-w-2xl text-[0.98rem] leading-relaxed text-ink/70">
                    {industry.overview}
                  </p>
                </Reveal>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <Reveal delay={1}>
                    <div>
                      <p className="font-display text-[0.62rem] uppercase tracking-[0.2em] text-ink/40">
                        Audience communication needs
                      </p>
                      <p className="mt-3 text-[0.88rem] leading-relaxed text-ink/60">
                        {industry.audience}
                      </p>
                    </div>
                  </Reveal>
                  <Reveal delay={2}>
                    <div>
                      <p className="font-display text-[0.62rem] uppercase tracking-[0.2em] text-ink/40">
                        Potential media opportunities
                      </p>
                      <ul className="mt-3 space-y-2">
                        {industry.opportunities.map((opportunity) => (
                          <li
                            key={opportunity}
                            className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-ink/60"
                          >
                            <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-yellow" />
                            {opportunity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={2}>
                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent("Multiple Services")}`}
                      className="link-arrow text-navy"
                    >
                      Discuss this sector
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-navy"
                    >
                      See capabilities
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Cross-sector capability"
            title={
              <>
                The category changes.
                <br />
                The discipline doesn't.
              </>
            }
            size="md"
          />
          <div className="mt-10 grid gap-8 border-t border-ink/10 pt-8 md:grid-cols-3">
            {[
              {
                title: "Audience",
                body: "Who decides, who influences, and what they need to believe before they act.",
              },
              {
                title: "Context",
                body: "Where that audience already is, physically and digitally, at the moment it matters.",
              },
              {
                title: "Evidence",
                body: "What can honestly be measured, and what should be stated as a judgement rather than a fact.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={((index % 3) + 1) as 1 | 2 | 3}>
                <div>
                  <h3 className="font-display text-[1.05rem] uppercase tracking-[0.02em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink/55">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={["Tell us who", "you need to"]}
        accent="reach."
        description="Share the sector, the audience and the objective. We will outline the environments and channels that could connect them."
        primaryLabel="Start a conversation"
        image="/images/digital-studio.jpg"
      />
    </>
  );
}

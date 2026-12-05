import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBand } from "@/components/CtaBand";
import { getProject, getRelatedProjects, projects } from "@/content/work";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} — ${project.category}`,
    description: project.summary,
    path: `/our-work/${project.slug}`,
    image: project.image,
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = getRelatedProjects(slug);

  const meta = [
    { label: "Client", value: project.client },
    { label: "Industry", value: project.industry },
    { label: "Category", value: project.category },
    { label: "Year", value: project.year },
  ];

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={<>{project.title}</>}
        description={project.summary}
        image={project.image}
        imageAlt={project.imageAlt}
        crumbs={[
          { name: "Our Work", path: "/our-work" },
          { name: project.title, path: `/our-work/${project.slug}` },
        ]}
        size="compact"
      />

      <section className="bg-white">
        <div className="shell">
          <div className="grid border-b border-ink/10 md:grid-cols-4">
            {meta.map((item) => (
              <div
                key={item.label}
                className="border-b border-ink/10 py-6 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
              >
                <p className="text-[0.62rem] uppercase tracking-[0.2em] text-ink/40">
                  {item.label}
                </p>
                <p className="mt-1.5 font-display text-[0.92rem] text-navy">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {project.isSample ? (
            <Reveal>
              <div className="mt-8 flex items-start gap-3 border border-brand-yellow/40 bg-brand-yellow/[0.06] p-5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy/60" />
                <p className="text-[0.8rem] leading-relaxed text-ink/60">
                  This is an illustrative capability demonstration. No client
                  relationship, campaign delivery or performance result is claimed.
                </p>
              </div>
            </Reveal>
          ) : null}

          <div className="grid gap-14 py-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <div className="space-y-12">
                <Reveal>
                  <div>
                    <h2 className="font-display text-[0.68rem] uppercase tracking-[0.22em] text-brand-yellow">
                      Campaign objective
                    </h2>
                    <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/70">
                      {project.objective}
                    </p>
                  </div>
                </Reveal>

                <Reveal>
                  <div>
                    <h2 className="font-display text-[0.68rem] uppercase tracking-[0.22em] text-brand-yellow">
                      The challenge
                    </h2>
                    <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/70">
                      {project.challenge}
                    </p>
                  </div>
                </Reveal>

                <Reveal>
                  <div>
                    <h2 className="font-display text-[0.68rem] uppercase tracking-[0.22em] text-brand-yellow">
                      Strategy
                    </h2>
                    <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/70">
                      {project.strategy}
                    </p>
                  </div>
                </Reveal>

                <Reveal>
                  <div>
                    <h2 className="font-display text-[0.68rem] uppercase tracking-[0.22em] text-brand-yellow">
                      Execution
                    </h2>
                    <ol className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                      {project.execution.map((step, index) => (
                        <li key={step} className="flex gap-5 py-4">
                          <span className="font-display text-[0.66rem] tracking-[0.2em] text-ink/35">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p className="text-[0.95rem] leading-relaxed text-ink/65">
                            {step}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>

                <Reveal>
                  <div className="bg-mist p-6 md:p-8">
                    <h2 className="font-display text-[0.68rem] uppercase tracking-[0.22em] text-navy/60">
                      Results
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {project.results.map((result) => (
                        <li
                          key={result}
                          className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-ink/60"
                        >
                          <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-yellow" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-8">
                <Reveal>
                  <div className="border border-ink/10 p-6">
                    <p className="font-display text-[0.64rem] uppercase tracking-[0.2em] text-ink/40">
                      Services deployed
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {project.services.map((service) => (
                        <li key={service} className="flex items-center gap-2.5">
                          <span className="h-1 w-1 rounded-full bg-brand-yellow" />
                          <span className="text-[0.88rem] text-ink/70">{service}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 border-t border-ink/10 pt-4">
                      <p className="font-display text-[0.64rem] uppercase tracking-[0.2em] text-ink/40">
                        Related services
                      </p>
                      <ul className="mt-3 space-y-2">
                        {project.relatedServices.map((service) => (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              className="group inline-flex items-center gap-2 text-[0.85rem] text-navy transition-colors hover:text-navy/60"
                            >
                              {service.label}
                              <ArrowUpRight className="h-3.5 w-3.5 text-brand-yellow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>

                <Reveal>
                  <div className="bg-navy p-6 text-white">
                    <p className="font-display text-[0.64rem] uppercase tracking-[0.2em] text-brand-yellow">
                      Have a similar objective?
                    </p>
                    <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">
                      Share the brief and we will outline how a comparable structure
                      could work for your brand.
                    </p>
                    <Link href="/contact" className="btn-primary mt-5 w-full">
                      Start a conversation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-mist">
        <div className="shell">
          <SectionHeading
            eyebrow="Related projects"
            title={
              <>
                More ways the
                <br />
                pieces connect.
              </>
            }
            size="md"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
          <div className="mt-10">
            <Link href="/our-work" className="link-arrow text-navy">
              View all projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={["Let's build the next", "one"]}
        accent="together."
        primaryLabel="Discuss your campaign"
        image="/images/airport.jpg"
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Megaphone,
  Plus,
  Quote,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ContentIcon } from "@/components/icons";
import { verticals } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About — Connecting Media. Empowering Brands. Creating Impact.",
  description:
    "Crossword Media is an integrated media and brand solutions company. Learn about our vision, mission, beliefs and how our three capabilities connect.",
  path: "/about",
});

const beliefIcons = [Sparkles, Target, Megaphone, Handshake, Users];

const beliefs = [
  {
    title: "Meaningful connections matter",
    body: "A campaign is only useful if it reaches people who could reasonably care.",
  },
  {
    title: "Creativity should serve business objectives",
    body: "Original work that does not move the business is decoration, not communication.",
  },
  {
    title: "Media creates opportunities",
    body: "The right environment gives a message room to be noticed and remembered.",
  },
  {
    title: "Strong partnerships create value",
    body: "Good work is built with clients, platforms and creators, not imposed on them.",
  },
  {
    title: "Every brand deserves relevant communication",
    body: "Ambition is not a function of budget. Relevance is available at every scale.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Crossword Media | About us"
        title={
          <>
            Connecting media.
            <br />
            Empowering brands.
            <br />
          </>
        }
        accent="Creating impact."
        description="An integrated media and brand solutions company built around a simple belief: the right message, in the right place, changes what people think and do."
        image="/images/pr-studio.jpg"
        imageAlt="A warm, cinematic podcast studio prepared for a recorded conversation"
        crumbs={[{ name: "About Us", path: "/about" }]}
        cta="Work with us"
      />

      {/* Who we are */}
      <section className="section bg-white">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Who we are"
              title={
                <>
                  A media partner
                  <br />
                  built for how
                  <br />
                  brands actually grow.
                </>
              }
            />
            <Reveal delay={2}>
              <div className="mt-8 max-w-2xl space-y-5 text-[1rem] leading-[1.8] text-ink/65">
                <p>
                  Crossword Media is an integrated media and brand solutions company
                  connecting businesses with audiences through media, digital
                  platforms, content, public relations and brand experiences.
                </p>
                <p>
                  We bring together traditional media environments and modern digital
                  communication channels to create meaningful brand visibility,
                  engagement and business opportunities — planned as one system rather
                  than a set of disconnected services.
                </p>
                <p>
                  Our work starts with the commercial question, not the format list.
                  What needs to change, for whom, and by when? Everything after that
                  follows from a clear answer.
                </p>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-9 flex flex-wrap gap-6">
                <Link href="/services" className="link-arrow text-navy">
                  Explore our capabilities
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="link-arrow text-navy">
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden bg-navy">
                <Image
                  src="/images/hero-transit.jpg"
                  alt="A railway platform at dusk with advertising screens and commuters"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 border-t border-white/20 p-6 backdrop-blur-[2px]">
                  <p className="font-display text-[0.62rem] uppercase tracking-[0.24em] text-brand-yellow">
                    Integrated by design
                  </p>
                  <p className="mt-2 font-display text-[1.15rem] leading-snug text-white">
                    Media · Publishing · Brand Solutions
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section bg-mist">
        <div className="shell">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                label: "Our vision",
                number: "01",
                title: "Meaningful connections between brands and audiences.",
                body: "To create meaningful connections between brands and audiences through evolving media opportunities and innovative communication solutions.",
                image: "/images/visuals/hero-terminal.jpg",
                imageAlt:
                  "A glass railway terminal at dusk with an illuminated digital advertising totem",
              },
              {
                label: "Our mission",
                number: "02",
                title: "Bring the right platforms together.",
                body: "To bring together media platforms, creativity, content and strategic partnerships to help businesses communicate effectively and build stronger brand visibility.",
                image: "/images/visuals/strip-award.jpg",
                imageAlt: "A golden trophy on a spotlit awards stage",
              },
            ].map((item, index) => (
              <Reveal key={item.label} delay={((index % 2) + 1) as 1 | 2}>
                <article className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[16px] border border-white/10 p-8 transition-[transform,border-color] duration-500 ease-premium hover:-translate-y-1 hover:border-brand-yellow/50 md:p-10">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1500ms] ease-premium group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/80 to-navy-deep/25" />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <p className="eyebrow text-brand-yellow">{item.label}</p>
                      <span className="font-display text-[0.66rem] tracking-[0.2em] text-white/40">
                        {item.number}
                      </span>
                    </div>
                    <h2 className="mt-5 font-logo text-[1.4rem] font-extrabold leading-snug tracking-[-0.02em] text-white md:text-[1.7rem]">
                      {item.title}
                    </h2>
                    <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-white/65">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="section relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="What we believe"
                tone="light"
                title={
                  <>
                    Five principles.
                    <br />
                    No exceptions.
                  </>
                }
              />
              <Reveal delay={2}>
                <Quote className="mt-10 h-10 w-10 text-brand-yellow" strokeWidth={1} />
                <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-white/50">
                  These are not values on a wall. They are the questions we ask before
                  recommending a channel, a format or a budget.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid gap-4 sm:grid-cols-2">
                {beliefs.map((belief, index) => {
                  const Icon = beliefIcons[index] ?? Sparkles;
                  return (
                    <Reveal
                      key={belief.title}
                      delay={((index % 4) + 1) as 1 | 2 | 3 | 4}
                    >
                      <li className="group flex h-full flex-col rounded-[14px] border border-white/10 bg-white/[0.02] p-6 transition-[transform,border-color,background-color] duration-500 ease-premium hover:-translate-y-1 hover:border-brand-yellow/50 hover:bg-white/[0.05]">
                        <div className="flex items-center justify-between">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand-yellow/60 text-brand-yellow transition-colors duration-500 group-hover:bg-brand-yellow group-hover:text-navy">
                            <Icon className="h-5 w-5" strokeWidth={1.6} />
                          </span>
                          <span className="font-display text-[0.62rem] tracking-[0.2em] text-white/30">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-5 font-display text-[1.05rem] font-medium leading-snug tracking-[-0.01em] text-white md:text-[1.15rem]">
                          {belief.title}
                        </h3>
                        <p className="mt-2 text-[0.86rem] leading-relaxed text-white/50">
                          {belief.body}
                        </p>
                      </li>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Our business ecosystem"
            title={
              <>
                Three verticals.
                <br />
                One integrated answer.
              </>
            }
            align="center"
            className="mx-auto"
            description="Each capability is strong on its own. The value multiplies when they are planned together."
          />

          <div className="mt-16 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {verticals.map((vertical, index) => (
              <div key={vertical.slug} className="contents">
                <Reveal delay={((index % 3) + 1) as 1 | 2 | 3}>
                  <Link
                    href={vertical.path}
                    className="group flex h-full flex-col border border-ink/10 bg-white p-7 transition-all duration-500 hover:border-navy/30 hover:shadow-card"
                  >
                    <div className="flex items-center justify-between">
                      <ContentIcon
                        name={vertical.capabilities[0].icon}
                        className="h-6 w-6 text-brand-yellow"
                      />
                      <span className="font-display text-[0.62rem] tracking-[0.2em] text-ink/30">
                        {vertical.number}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[1.05rem] font-medium uppercase leading-snug tracking-[-0.01em] text-navy">
                      {vertical.title}
                    </h3>
                    <p className="mt-3 text-[0.84rem] leading-relaxed text-ink/55">
                      {vertical.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.18em] text-navy/50 transition-colors group-hover:text-navy">
                      View capability
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </Reveal>
                {index < verticals.length - 1 ? (
                  <div className="hidden items-center justify-center lg:flex">
                    <Plus className="h-5 w-5 text-navy/25" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <Reveal>
            <div className="mt-4 flex flex-col items-center gap-3">
              <span className="hidden h-8 w-px bg-navy/20 lg:block" />
              <span className="font-display text-[0.66rem] uppercase tracking-[0.24em] text-ink/40">
                Equals
              </span>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-4 flex flex-col items-center justify-between gap-6 bg-navy px-7 py-8 text-white md:flex-row md:px-10">
              <div>
                <p className="font-display text-[0.62rem] uppercase tracking-[0.24em] text-brand-yellow">
                  The outcome
                </p>
                <p className="mt-2 font-display text-[1.45rem] font-medium uppercase tracking-[-0.02em] md:text-[1.9rem]">
                  Integrated brand solutions.
                </p>
              </div>
              <Link href="/services" className="btn-primary">
                Explore all services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <p className="mt-8 text-center text-[0.78rem] text-ink/40">
              Company history, team size, office locations and awards are published
              only once supplied and verified by Crossword Media.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={["Let's build something", "worth"]}
        accent="remembering."
        description="Tell us where the business needs to go. We will help you find the media and communication route to get there."
        primaryLabel="Start a conversation"
        image="/images/airport.jpg"
      />
    </>
  );
}

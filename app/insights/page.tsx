import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ArticleCard } from "@/components/ArticleCard";
import { InsightsBrowser } from "@/components/InsightsBrowser";
import { CtaBand } from "@/components/CtaBand";
import { articles } from "@/content/insights";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Insights — Perspectives on Media, Digital & Brand",
  description:
    "Editorial perspectives on media and advertising, digital marketing, public relations, brand strategy and the changing world of communication.",
  path: "/insights",
});

export default function InsightsPage() {
  const featured = articles.find((article) => article.featured) ?? articles[0];

  return (
    <>
      <PageHero
        eyebrow="Crossword Media | Insights"
        title={
          <>
            A closer look at the
            <br />
          </>
        }
        accent="world of media."
        description="Editorial perspectives on the environments, channels and conversations that shape how brands are seen."
        image="/images/digital-studio.jpg"
        imageAlt="A creative digital studio with campaign analytics on screen"
        crumbs={[{ name: "Insights", path: "/insights" }]}
      />

      <section className="section bg-white !pt-14">
        <div className="shell">
          <Reveal>
            <article className="group relative grid gap-8 border border-ink/10 lg:grid-cols-12">
              <Link
                href={`/insights/${featured.slug}`}
                className="absolute inset-0 z-20"
                aria-label={featured.title}
              />
              <div className="relative aspect-[16/10] overflow-hidden bg-navy lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                <span className="absolute left-5 top-5 bg-navy/85 px-3 py-1.5 font-display text-[0.6rem] uppercase tracking-[0.18em] text-brand-yellow backdrop-blur">
                  Featured · {featured.category}
                </span>
              </div>
              <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5">
                <div className="flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.14em] text-ink/40">
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                  <span className="h-[3px] w-[3px] rounded-full bg-brand-yellow" />
                  <span>{featured.readingTime}</span>
                </div>
                <h2 className="mt-4 font-display text-[1.6rem] font-medium leading-[1.15] tracking-[-0.025em] text-navy md:text-[2.2rem]">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[0.92rem] leading-relaxed text-ink/60">
                  {featured.excerpt}
                </p>
                <span className="link-arrow mt-7 text-navy">
                  Read the article
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </article>
          </Reveal>

          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-navy/60">All insights</p>
                <h2 className="mt-4 font-display text-display-md font-medium uppercase text-navy">
                  Thinking out loud.
                </h2>
              </div>
              <p className="max-w-sm text-[0.82rem] leading-relaxed text-ink/45">
                Sample editorial written for this website. These are perspectives, not
                reported news, and are labelled accordingly.
              </p>
            </div>
            <div className="mt-8">
              <InsightsBrowser excludeSlug={featured.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-mist py-16">
        <div className="shell flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-navy/60">Stay in the loop</p>
            <p className="mt-4 max-w-xl font-display text-[1.3rem] font-medium leading-snug text-navy">
              New perspectives on media, digital and brand influence.
            </p>
          </div>
          <Link href="/contact" className="btn-dark shrink-0">
            Talk to the team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CtaBand
        title={["Have a media", "question worth"]}
        accent="discussing?"
        description="Bring the question to a conversation. We will give you a considered answer, not a sales deck."
        primaryLabel="Start a conversation"
        image="/images/pr-studio.jpg"
      />
    </>
  );
}

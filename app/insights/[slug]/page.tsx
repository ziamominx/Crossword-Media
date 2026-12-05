import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { articles, getArticle, getRelatedArticles } from "@/content/insights";
import { articleSchema, buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { formatDate } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.date,
  });
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(slug);
  const shareUrl = new URL(`/insights/${article.slug}`, site.url).toString();
  const shareText = encodeURIComponent(article.title);

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: article.title,
          description: article.excerpt,
          path: `/insights/${article.slug}`,
          image: article.image,
          date: article.date,
          author: article.author,
        })}
      />

      <PageHero
        eyebrow={`${article.category} | Insight`}
        title={<>{article.title}</>}
        description={article.excerpt}
        image={article.image}
        imageAlt={article.imageAlt}
        crumbs={[
          { name: "Insights", path: "/insights" },
          { name: article.category, path: "/insights" },
        ]}
        size="compact"
      />

      <article className="bg-white">
        <div className="shell grid gap-12 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-ink/10 pb-6 text-[0.7rem] uppercase tracking-[0.14em] text-ink/45">
              <span>{article.author}</span>
              <span className="h-[3px] w-[3px] rounded-full bg-brand-yellow" />
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span className="h-[3px] w-[3px] rounded-full bg-brand-yellow" />
              <span>{article.readingTime}</span>
            </div>

            {article.isSample ? (
              <div className="mt-6 flex items-start gap-3 border border-brand-yellow/40 bg-brand-yellow/[0.06] p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy/60" />
                <p className="text-[0.78rem] leading-relaxed text-ink/60">
                  Sample editorial written for this website. It is not reported news
                  and does not describe a client campaign.
                </p>
              </div>
            ) : null}

            <div className="prose-editorial mt-8">
              {article.body.map((block, index) => {
                if (block.type === "h2") {
                  return (
                    <h2 key={index} id={`section-${index}`}>
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "h3") return <h3 key={index}>{block.text}</h3>;
                if (block.type === "ul") {
                  return (
                    <ul key={index}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "quote") {
                  return <blockquote key={index}>{block.text}</blockquote>;
                }
                return <p key={index}>{block.text}</p>;
              })}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-6">
              <Link href="/insights" className="link-arrow text-navy">
                <ArrowLeft className="h-4 w-4" />
                All insights
              </Link>
              <div className="flex items-center gap-3">
                <span className="text-[0.64rem] uppercase tracking-[0.18em] text-ink/40">
                  Share
                </span>
                {[
                  {
                    label: "LinkedIn",
                    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
                  },
                  {
                    label: "X",
                    href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${shareText}`,
                  },
                  {
                    label: "Facebook",
                    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                  },
                ].map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-ink/15 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.12em] text-ink/60 transition-colors hover:border-navy hover:bg-navy hover:text-white"
                  >
                    {channel.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-8">
              <Reveal>
                <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal>
                <div className="bg-navy p-6 text-white">
                  <p className="font-display text-[0.62rem] uppercase tracking-[0.22em] text-brand-yellow">
                    Crossword Media
                  </p>
                  <p className="mt-3 font-display text-[1.1rem] leading-snug">
                    One partner. Multiple media possibilities.
                  </p>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-white/55">
                    Media, digital and brand influence planned as one system.
                  </p>
                  <Link href="/services" className="btn-primary mt-5 w-full">
                    Explore capabilities
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </article>

      <section className="section border-t border-ink/10 bg-mist">
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-navy/60">Related reading</p>
              <h2 className="mt-4 font-display text-display-sm font-medium uppercase text-navy">
                Continue the thread.
              </h2>
            </div>
            <Link href="/insights" className="hidden link-arrow text-navy sm:inline-flex">
              All insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={["Turn perspective", "into a practical"]}
        accent="plan."
        description="If a point here is relevant to your business, let's talk about what it would look like in practice."
        primaryLabel="Start a conversation"
        image="/images/hero-transit.jpg"
      />
    </>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { Reveal } from "@/components/Reveal";
import { articles } from "@/content/insights";

const latest = [...articles]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 3);

/** Three latest editorial pieces, so the homepage keeps giving the reader more. */
export function InsightTeasers() {
  return (
    <section className="relative border-t border-white/10 bg-navy py-[clamp(3rem,5.5vw,5.5rem)]">
      <div className="shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <Reveal>
            <span className="eyebrow text-brand-yellow">Insights</span>
            <h2 className="mt-4 font-logo text-[clamp(1.8rem,3.2vw,2.7rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-white">
              Worth reading next.
            </h2>
          </Reveal>
          <Link href="/insights" className="link-arrow text-brand-yellow">
            All insights
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {latest.map((article, index) => (
            <Reveal key={article.slug} delay={((index % 3) + 1) as 1 | 2 | 3}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

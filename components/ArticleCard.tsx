import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/content/insights";
import { formatDate } from "@/lib/utils";

export function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col transition-transform duration-500 ease-premium hover:-translate-y-1.5">
      <Link
        href={`/insights/${article.slug}`}
        className="absolute inset-0 z-20"
        aria-label={article.title}
      />
      <div
        className={`relative overflow-hidden bg-navy ${
          featured ? "aspect-[16/10]" : "aspect-[16/11]"
        }`}
      >
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent opacity-60" />
        <span className="absolute left-4 top-4 bg-navy/85 px-3 py-1.5 font-display text-[0.6rem] uppercase tracking-[0.18em] text-brand-yellow backdrop-blur">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.14em] text-ink/40">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span className="h-[3px] w-[3px] rounded-full bg-brand-yellow" />
          <span>{article.readingTime}</span>
        </div>
        <h3
          className={`mt-3 font-display font-medium leading-snug tracking-[-0.015em] text-navy transition-colors group-hover:text-brand-yellow ${
            featured ? "text-[1.5rem] md:text-[1.9rem]" : "text-[1.15rem]"
          }`}
        >
          {article.title}
        </h3>
        <p className="mt-3 text-[0.88rem] leading-relaxed text-ink/55">
          {article.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 self-start text-[0.66rem] uppercase tracking-[0.18em] text-navy">
          Read article
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </article>
  );
}

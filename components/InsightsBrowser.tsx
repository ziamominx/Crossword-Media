"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { articles, insightCategories } from "@/content/insights";
import { ArticleCard } from "@/components/ArticleCard";
import { cn } from "@/lib/utils";

export function InsightsBrowser({ excludeSlug }: { excludeSlug?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (excludeSlug && article.slug === excludeSlug) return false;
      const inCategory = category === "All" || article.category === category;
      const matches =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return inCategory && matches;
    });
  }, [query, category, excludeSlug]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-ink/10 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 lg:flex-wrap"
          role="tablist"
          aria-label="Filter articles by category"
        >
          {insightCategories.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={cn(
                  "shrink-0 px-3.5 py-2 font-display text-[0.65rem] uppercase tracking-[0.14em] transition-all duration-300",
                  active
                    ? "bg-navy text-white"
                    : "text-ink/50 hover:bg-mist hover:text-navy",
                )}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" />
          <label htmlFor="insight-search" className="sr-only">
            Search insights
          </label>
          <input
            id="insight-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search insights"
            className="field !min-h-11 !py-2.5 !pl-10 !pr-10 !text-[0.86rem]"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-navy"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-6 text-[0.72rem] uppercase tracking-[0.16em] text-ink/40" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        {category !== "All" ? ` · ${category}` : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-ink/10 bg-mist p-10 text-center">
          <p className="font-display text-[1.1rem] text-navy">
            No articles match that search.
          </p>
          <p className="mt-2 text-[0.88rem] text-ink/55">
            Try a broader term, or clear the category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="link-arrow mt-5 text-navy"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

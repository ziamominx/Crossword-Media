import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/work";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col transition-transform duration-500 ease-premium hover:-translate-y-1.5">
      <Link
        href={`/our-work/${project.slug}`}
        className="absolute inset-0 z-20"
        aria-label={project.title}
      />
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 bg-navy/85 px-3 py-1.5 font-display text-[0.6rem] uppercase tracking-[0.18em] text-brand-yellow backdrop-blur">
          {project.category}
        </span>
        {project.isSample ? (
          <span className="absolute bottom-4 left-4 border border-white/25 bg-navy/70 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.16em] text-white/70 backdrop-blur">
            Illustrative example
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col border-b border-ink/10 pb-6 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-[1.22rem] font-medium leading-snug tracking-[-0.015em] text-navy transition-colors duration-300 group-hover:text-brand-yellow">
              {project.title}
            </h3>
            <p className="mt-1.5 text-[0.78rem] uppercase tracking-[0.12em] text-ink/40">
              {project.client} · {project.industry}
            </p>
          </div>
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-navy transition-all duration-500 ease-premium group-hover:border-brand-yellow group-hover:bg-brand-yellow">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-4 text-[0.88rem] leading-relaxed text-ink/55">
          {project.summary}
        </p>
      </div>
    </article>
  );
}

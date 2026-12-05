import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { ContentIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export function IndustriesGrid({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`mt-14 grid border-l border-t ${
        dark ? "border-white/10" : "border-ink/10"
      } sm:grid-cols-2 lg:grid-cols-3`}
    >
      {industries.map((industry, index) => (
        <Reveal key={industry.slug} delay={((index % 3) + 1) as 1 | 2 | 3}>
          <Link
            href={`/industries#${industry.slug}`}
            className={`group relative flex h-full flex-col justify-between gap-8 border-b border-r p-7 transition-colors duration-500 md:p-9 ${
              dark
                ? "border-white/10 hover:bg-white/[0.04]"
                : "border-ink/10 hover:bg-mist"
            }`}
          >
            <div className="flex items-start justify-between">
              <ContentIcon
                name={industry.icon}
                className={`h-7 w-7 ${dark ? "text-brand-yellow" : "text-navy/60"} transition-colors group-hover:text-brand-yellow`}
              />
              <span
                className={`font-display text-[0.65rem] tracking-[0.2em] ${
                  dark ? "text-white/30" : "text-ink/30"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div>
              <h3
                className={`font-display text-[1.05rem] font-medium leading-snug tracking-[-0.01em] transition-colors group-hover:text-brand-yellow md:text-[1.15rem] ${
                  dark ? "text-white" : "text-navy"
                }`}
              >
                {industry.name}
              </h3>
              <p
                className={`mt-3 max-w-xs text-[0.83rem] leading-relaxed ${
                  dark ? "text-white/50" : "text-ink/55"
                }`}
              >
                {industry.audience}
              </p>
              <span
                className={`mt-5 inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.18em] ${
                  dark ? "text-white/35" : "text-ink/40"
                }`}
              >
                Explore the approach
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

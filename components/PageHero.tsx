import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

type Crumb = { name: string; path: string };

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  image,
  imageAlt,
  crumbs,
  cta,
  ctaHref = "/contact",
  children,
  size = "default",
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  accent?: string;
  description?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  crumbs: Crumb[];
  cta?: string;
  ctaHref?: string;
  children?: React.ReactNode;
  size?: "default" | "compact";
  align?: "left" | "center";
}) {
  const allCrumbs = [{ name: "Home", path: "/" }, ...crumbs];

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {image ? (
        <>
          <Image
            src={image}
            alt={imageAlt || ""}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/70" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_10%,rgba(245,185,0,0.10),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
        </>
      )}

      <div
        className={cn(
          "shell relative pb-16 md:pb-24",
          size === "compact" ? "pt-[122px] md:pt-[150px]" : "pt-[132px] md:pt-[186px]",
        )}
      >
        <nav aria-label="Breadcrumb">
          <ol
            className={cn(
              "flex flex-wrap items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-white/40",
              align === "center" && "justify-center",
            )}
          >
            {allCrumbs.map((crumb, index) => {
              const last = index === allCrumbs.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-2">
                  {last ? (
                    <span aria-current="page" className="text-white/70">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link href={crumb.path} className="transition-colors hover:text-brand-yellow">
                        {crumb.name}
                      </Link>
                      <ChevronRight className="h-3 w-3 text-white/25" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className={cn("mt-10 max-w-4xl", align === "center" && "mx-auto text-center")}>
          {eyebrow ? (
            <Reveal>
              <p
                className={cn(
                  "eyebrow text-brand-yellow",
                  align === "center" && "justify-center",
                )}
              >
                {eyebrow}
              </p>
            </Reveal>
          ) : null}
          <Reveal delay={1}>
            <h1 className="mt-6 text-display-xl font-medium uppercase text-white">
              {title}
              {accent ? (
                <>
                  {" "}
                  <span className="text-brand-yellow">{accent}</span>
                </>
              ) : null}
            </h1>
          </Reveal>
          {description ? (
            <Reveal delay={2}>
              <div className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-white/65 md:text-[1.12rem]">
                {description}
              </div>
            </Reveal>
          ) : null}
          {cta ? (
            <Reveal delay={3}>
              <div className={cn("mt-9 flex flex-wrap gap-3", align === "center" && "justify-center")}>
                <Link href={ctaHref} className="btn-primary">
                  {cta}
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ) : null}
          {children}
        </div>
      </div>

      <JsonLd data={breadcrumbSchema(allCrumbs)} />
    </section>
  );
}

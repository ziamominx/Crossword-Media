import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

type Crumb = { name: string; path: string };

const clip = "polygon(9% 0%, 100% 0%, 91% 100%, 0% 100%)";

/**
 * Shared inner-page hero, built on the homepage system: headline and actions on
 * the shell margin, a slanted image panel bleeding toward the right edge, and
 * the yellow arc closing the band.
 */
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
  const compact = size === "compact";

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(245,185,0,0.12),transparent_55%)]" />

      <div
        className={cn(
          "shell relative z-10 grid items-center gap-10 pb-14 md:pb-16 lg:gap-12",
          image && "lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]",
          compact ? "pt-[118px] lg:pt-[150px]" : "pt-[128px] lg:pt-[168px]",
        )}
      >
        <div className={cn("min-w-0", align === "center" && "text-center")}>
          <nav aria-label="Breadcrumb">
            <ol
              className={cn(
                "flex flex-wrap items-center gap-2 text-[0.66rem] uppercase tracking-[0.18em] text-white/40",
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
                        <Link
                          href={crumb.path}
                          className="transition-colors hover:text-brand-yellow"
                        >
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

          {eyebrow ? (
            <Reveal>
              <p
                className={cn(
                  "eyebrow mt-7 text-brand-yellow",
                  align === "center" && "justify-center",
                )}
              >
                {eyebrow}
              </p>
            </Reveal>
          ) : null}

          <Reveal delay={1}>
            <h1 className="mt-5 font-logo text-[clamp(2.15rem,3.7vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white">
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
              <div
                className={cn(
                  "mt-6 max-w-xl text-[1rem] leading-[1.65] text-white/75",
                  align === "center" && "mx-auto",
                )}
              >
                {description}
              </div>
            </Reveal>
          ) : null}

          {cta ? (
            <Reveal delay={3}>
              <div
                className={cn(
                  "mt-8 flex flex-wrap items-center gap-3",
                  align === "center" && "justify-center",
                )}
              >
                <Link href={ctaHref} className="btn-primary">
                  {cta}
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
                <Link href="/services" className="btn-outline">
                  Explore Services
                </Link>
              </div>
            </Reveal>
          ) : null}

          {children}
        </div>

        <div
          className={cn(
            "relative",
            !image && "hidden",
            compact ? "h-[230px] sm:h-[280px]" : "h-[250px] sm:h-[320px]",
            "lg:h-[360px]",
          )}
        >
          {image ? (
            <div className="absolute inset-0">
              <div
                className="absolute inset-0 bg-brand-yellow/85"
                style={{ clipPath: clip }}
              />
              <div
                className="absolute inset-y-0 left-[4px] right-0 overflow-hidden"
                style={{ clipPath: clip }}
              >
                <Image
                  src={image}
                  alt={imageAlt || ""}
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/5 to-transparent" />
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 overflow-hidden border border-white/10 bg-[radial-gradient(circle_at_70%_20%,rgba(245,185,0,0.18),transparent_60%)]">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
            </div>
          )}
        </div>
      </div>

      {/* Yellow arc closing the hero */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[70px] overflow-hidden">
        <div className="absolute left-1/2 top-[16px] h-[220px] w-[136%] -translate-x-1/2 rounded-[50%] border-t-[3px] border-brand-yellow/70" />
      </div>

      <JsonLd data={breadcrumbSchema(allCrumbs)} />
    </section>
  );
}

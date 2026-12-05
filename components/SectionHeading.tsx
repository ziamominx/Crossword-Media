import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  tone = "dark",
  align = "left",
  size = "lg",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  accent?: string;
  description?: React.ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  size?: "lg" | "md" | "sm";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <p
            className={cn(
              "eyebrow",
              light ? "text-brand-yellow" : "text-navy/60",
              align === "center" && "justify-center",
            )}
          >
            {eyebrow}
          </p>
        </Reveal>
      ) : null}
      <Reveal delay={1}>
        <h2
          className={cn(
            "mt-5 font-display font-medium uppercase",
            size === "lg" && "text-display-lg",
            size === "md" && "text-display-md",
            size === "sm" && "text-display-sm",
            light ? "text-white" : "text-navy",
          )}
        >
          {title}
          {accent ? (
            <>
              {" "}
              <span className="text-brand-yellow">{accent}</span>
            </>
          ) : null}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={2}>
          <div
            className={cn(
              "body-lg mt-6",
              align === "center" && "mx-auto",
              light ? "text-white/65" : "text-ink/65",
            )}
          >
            {description}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Crossword Media logo: the supplied artwork used complete and unmodified
 * (wordmark, tilted W card, yellow accents and underline). No type is set
 * alongside it — the image is the whole lockup.
 *
 * tone="light" for dark backgrounds (the supplied white artwork),
 * tone="dark" for white backgrounds (ink version of the same artwork).
 */
export function BrandMark({
  tone = "light",
  className,
  compact = false,
}: {
  tone?: "light" | "dark";
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Crossword Media — home"
      className={cn("group inline-flex shrink-0 items-center", className)}
    >
      <Image
        src={tone === "light" ? "/brand/crossword-logo.png" : "/brand/crossword-logo-ink.png"}
        alt="Crossword Media"
        width={1543}
        height={390}
        priority
        sizes="(min-width: 1024px) 170px, 140px"
        className={cn(
          "h-auto w-auto transition-transform duration-500 ease-premium group-hover:-translate-y-0.5",
          compact ? "h-8" : "h-9 sm:h-[42px]",
        )}
      />
    </Link>
  );
}

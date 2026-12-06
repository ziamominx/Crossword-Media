import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Looping horizontal ribbon. The children are rendered twice so the track can
 * span -50% and repeat without a visible seam — the continuous motion the page
 * uses to keep revealing imagery as the reader moves down.
 */
export function Marquee({
  children,
  className,
  duration = 46,
  reverse = false,
  pauseOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      className={cn("group relative flex w-full overflow-hidden", className)}
    >
      <div
        className={cn(
          "marquee-track flex w-max shrink-0",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-stretch gap-4 pr-4">{children}</div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-stretch gap-4 pr-4"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

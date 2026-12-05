"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

/**
 * Opens the campaign film in a modal player rather than sending the visitor to
 * a raw MP4 URL. The video is only mounted once the button is pressed.
 */
export function CampaignFilm({
  src,
  poster,
  title,
  label = "Watch the film",
  variant = "link",
}: {
  src: string;
  poster: string;
  title: string;
  label?: string;
  variant?: "link" | "icon";
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Play the ${title} film`}
        className={
          variant === "icon"
            ? "absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-navy-deep/70 text-white backdrop-blur transition-all duration-300 ease-premium hover:scale-105 hover:border-brand-yellow hover:bg-brand-yellow hover:text-navy"
            : "inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-display text-[0.68rem] uppercase tracking-[0.16em] text-white/80 transition-all duration-300 ease-premium hover:border-brand-yellow hover:bg-brand-yellow hover:text-navy"
        }
      >
        {variant === "icon" ? (
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        ) : (
          <>
            {label}
            <Play className="h-3 w-3 fill-current" />
          </>
        )}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} campaign film`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm md:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close the film"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-navy md:right-8 md:top-8"
          >
            <X className="h-5 w-5" />
          </button>

          <video
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            className="max-h-[80vh] w-full max-w-5xl rounded-lg bg-black shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]"
          />
        </div>
      ) : null}
    </>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Inline film tile with sound. Hover plays it (sound when the browser allows
 * audible autoplay; otherwise muted with a "Tap for sound" control). The play
 * button or a tap starts it with sound. Only one film plays at a time.
 */
export function ConnectionFilm({
  src,
  title,
  poster,
  className,
}: {
  src: string;
  title: string;
  poster?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const playWithSound = useCallback(async (allowMutedFallback: boolean) => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    try {
      await video.play();
    } catch {
      if (!allowMutedFallback) return;
      // Browsers can block audible autoplay until the visitor interacts with
      // the page. Play muted so hover still previews, and offer unmute.
      video.muted = true;
      try {
        await video.play();
      } catch {
        /* ignore */
      }
    }
  }, []);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void playWithSound(true);
    else video.pause();
  }, [playWithSound]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => {
      setPlaying(true);
      window.dispatchEvent(
        new CustomEvent<HTMLVideoElement>("connection-film:play", {
          detail: video,
        }),
      );
    };
    const onPause = () => setPlaying(false);
    const onVolumeChange = () => setMuted(video.muted);
    const onOtherPlay = (event: Event) => {
      const other = (event as CustomEvent<HTMLVideoElement>).detail;
      if (other && other !== video) video.pause();
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("volumechange", onVolumeChange);
    window.addEventListener("connection-film:play", onOtherPlay);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("volumechange", onVolumeChange);
      window.removeEventListener("connection-film:play", onOtherPlay);
    };
  }, []);

  return (
    <div
      className={className ?? "relative"}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") void playWithSound(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        const video = videoRef.current;
        if (!video) return;
        video.pause();
        video.currentTime = 0;
        video.muted = false;
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={title}
        loop
        playsInline
        preload="metadata"
        onClick={toggle}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-[1.04]"
      />

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        className={`absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy-deep/75 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-brand-yellow hover:bg-brand-yellow hover:text-navy ${
          playing ? "pointer-events-none scale-90 opacity-0" : "opacity-100"
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.14-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
          </svg>
        )}
      </button>

      {playing ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            const video = videoRef.current;
            if (!video) return;
            video.muted = !video.muted;
          }}
          aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
          className={`absolute bottom-3 right-3 z-20 flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-navy-deep/75 text-white backdrop-blur-sm transition-colors duration-300 hover:border-brand-yellow hover:bg-brand-yellow hover:text-navy ${
            muted
              ? "px-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em]"
              : "w-9 justify-center"
          }`}
        >
          {muted ? (
            <>
              <VolumeX className="h-4 w-4" strokeWidth={1.75} />
              <span>Tap for sound</span>
            </>
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      ) : null}
    </div>
  );
}

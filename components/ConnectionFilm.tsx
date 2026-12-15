"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Inline film tile: plays muted on hover (mouse), and can be started or paused
 * with the centred play button or by tapping the video on touch screens.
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

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <div
      className={`group/film relative ${className ?? ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") play();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        const video = videoRef.current;
        if (!video) return;
        video.pause();
        video.currentTime = 0;
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={title}
        muted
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
    </div>
  );
}

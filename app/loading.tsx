export default function Loading() {
  return (
    <div
      className="flex min-h-[70svh] items-center justify-center bg-navy"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading page</span>
      <span className="flex items-center gap-3">
        <span className="h-1 w-10 animate-pulse rounded-full bg-brand-yellow/80" />
        <span className="h-1 w-4 animate-pulse rounded-full bg-white/25 [animation-delay:150ms]" />
        <span className="h-1 w-2 animate-pulse rounded-full bg-white/15 [animation-delay:300ms]" />
      </span>
    </div>
  );
}

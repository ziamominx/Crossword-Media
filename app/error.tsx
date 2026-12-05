"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surfaces the failure in the browser console and any log drain attached to
    // the host, without ever rendering the message to visitors.
    console.error("[app] Unhandled error", error.digest || "", error.message);
  }, [error]);

  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[380px] w-[380px] rounded-full bg-brand-yellow/[0.07] blur-3xl" />
      <div className="shell relative py-32">
        <p className="eyebrow text-brand-yellow">Something went wrong</p>
        <h1 className="mt-6 max-w-2xl text-display-lg font-medium uppercase">
          This page hit a snag.
          <br />
          <span className="text-brand-yellow">Try again in a moment.</span>
        </h1>
        <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-white/60">
          The rest of the site is unaffected. Reload this page, or head back to a
          page that works while we look into it.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            Try again
            <RotateCcw className="h-4 w-4" />
          </button>
          <Link href="/" className="btn-outline">
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

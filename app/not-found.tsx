import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="pointer-events-none absolute -right-20 top-0 h-[420px] w-[420px] rounded-full bg-brand-yellow/[0.08] blur-3xl" />
      <div className="shell relative py-32">
        <p className="eyebrow text-brand-yellow">Error 404</p>
        <h1 className="mt-6 max-w-3xl text-display-lg font-medium uppercase">
          This page has moved on.
          <br />
          <span className="text-brand-yellow">The brand hasn&apos;t.</span>
        </h1>
        <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-white/60">
          The page you were looking for does not exist, or has been restructured. Try
          one of the routes below.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/services" className="btn-outline">
            Explore services
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

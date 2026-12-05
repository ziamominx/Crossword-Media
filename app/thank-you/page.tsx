import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Thank you — Enquiry received",
  description:
    "Your business enquiry has been received by Crossword Media.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="shell relative py-32">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow text-navy">
          <Check className="h-7 w-7" />
        </span>
        <p className="eyebrow mt-8 text-brand-yellow">Enquiry received</p>
        <h1 className="mt-5 max-w-2xl text-display-lg font-medium uppercase">
          Thank you.
          <br />
          <span className="text-brand-yellow">We&apos;ll take it from here.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-white/60">
          Your brief has been recorded and will be reviewed by the team. If you need to
          add anything, reply to the confirmation or contact us directly.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/insights" className="btn-primary">
            Read our insights
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/" className="btn-outline">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}

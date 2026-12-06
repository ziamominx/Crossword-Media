import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { philosophyStatement } from "@/content/trust";

/** Full-bleed quote band: the brand's point of view, carried by a slow-moving image. */
export function StatementBand() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/visuals/strip-award.jpg"
        alt=""
        fill
        sizes="100vw"
        className="animate-slow-pan object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />

      <div className="shell relative py-[clamp(3.5rem,7vw,6rem)]">
        <Reveal>
          <span className="eyebrow text-brand-yellow">
            {philosophyStatement.eyebrow}
          </span>
          <blockquote className="mt-6 max-w-[860px] font-logo text-[clamp(1.5rem,3.2vw,2.5rem)] font-extrabold leading-[1.16] tracking-[-0.025em] text-white">
            “{philosophyStatement.quote}”
          </blockquote>
          <p className="mt-5 max-w-[560px] text-[0.98rem] leading-[1.7] text-white/65">
            {philosophyStatement.body}
          </p>
          <Link href="/about" className="link-arrow mt-7 text-brand-yellow">
            How we work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

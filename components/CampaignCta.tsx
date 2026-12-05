import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

/** Closing band: one question, one primary action, as in the reference layout. */
export function CampaignCta() {
  return (
    <section
      data-contact-anchor
      className="relative isolate overflow-hidden bg-[#0a1526]"
    >
      <Image
        src="/images/visuals/cta-night.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-bottom opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-navy/75 to-navy/90" />

      <div className="pointer-events-none absolute -bottom-24 left-[-6%] h-[210px] w-[46%]">
        <div className="absolute inset-0 rounded-[50%] border-t-2 border-brand-yellow/70" />
        <div className="absolute inset-x-6 top-5 bottom-0 rounded-[50%] border-t border-brand-yellow/40" />
      </div>

      <div className="shell relative flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <Reveal>
          <h2 className="font-logo text-[clamp(1.55rem,2.9vw,2.35rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
            Have a campaign in mind?
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <Link href="/contact" className="btn-primary shrink-0">
            Start a Conversation
            <ArrowRight className="btn-arrow h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

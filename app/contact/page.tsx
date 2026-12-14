import type { Metadata } from "next";
import Link from "next/link";
import {
  ClipboardList,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Phone,
  Route,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import {
  contactConfigured,
  site,
  whatsappHref,
} from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Let's Start a Conversation",
  description:
    "Tell us about your brand, campaign or business requirements. Our team can explore the right media and brand solutions for your objectives.",
  path: "/contact",
  image: "/images/pr-studio.jpg",
});

const contactFaqs = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Enquiries are reviewed during business hours. Response times depend on the scope of the brief, but straightforward campaign questions are usually answered within one to two working days.",
  },
  {
    question: "What should I include in a brief?",
    answer:
      "The objective, the audience, the markets or cities involved, the timing and any budget range you are working within. A paragraph is enough to start — we can shape the rest together.",
  },
  {
    question: "Can you sign an NDA before we discuss details?",
    answer:
      "Yes. If the brief is confidential, say so in the message and the team will arrange the appropriate agreement before any detailed discussion.",
  },
  {
    question: "Do you work with brands that already have an agency?",
    answer:
      "Frequently. The team can operate as a specialist media or brand partner alongside an existing agency, or take a defined part of the programme.",
  },
  {
    question: "Which markets do you cover?",
    answer:
      "Campaigns are planned around the markets that matter to the brief. Share the cities or regions involved and the team will confirm the media available there before recommending a plan.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  const contactSchema = {
    ...breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
    "@type": "ContactPage",
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <PageHero
        eyebrow="Crossword Media | Contact"
        title={
          <>
            Let's start
            <br />
          </>
        }
        accent="a conversation."
        description="Tell us about your brand, campaign or business requirements. Our team can explore the right media and brand solutions for your objectives."
        image="/images/pr-studio.jpg"
        imageAlt="A warm, cinematic podcast studio prepared for a recorded conversation"
        crumbs={[{ name: "Contact", path: "/contact" }]}
        size="compact"
      />

      <section
        id="enquiry"
        data-contact-anchor
        className="section scroll-mt-16 bg-white"
      >
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-8">
              <p className="eyebrow text-navy/60">Business enquiry</p>
              <h2 className="mt-4 font-display text-display-md font-medium uppercase text-navy">
                Tell us what you
                <br />
                need to achieve.
              </h2>
            </div>
            <EnquiryForm defaultService={service || ""} />
            <p className="mt-5 max-w-xl text-[0.78rem] leading-relaxed text-ink/40">
              Fields marked <span className="text-brand-yellow">*</span> are required.
              Submissions are validated on the server and protected against automated
              abuse. Enquiry records are never publicly accessible.
            </p>
          </div>

          <aside className="lg:col-span-5">
            <Reveal>
              <div className="bg-navy p-7 text-white md:p-8">
                <p className="eyebrow text-brand-yellow">Direct contact</p>
                <div className="mt-6 border-b border-white/10 pb-6">
                  <p className="font-display text-[1.05rem] font-semibold tracking-[0.01em] text-white">
                    {site.contact.name}
                  </p>
                  <p className="mt-1 text-[0.85rem] text-white/70">
                    {site.contact.role}
                  </p>
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-brand-yellow/90">
                    {site.contact.unit}
                  </p>
                </div>
                <ul className="mt-6 space-y-6">
                  <li className="flex gap-4">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                    <div>
                      <p className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">
                        Business email
                      </p>
                      {contactConfigured.email ? (
                        <a
                          href={`mailto:${site.email}`}
                          className="mt-1 block text-[0.95rem] text-white transition-colors hover:text-brand-yellow"
                        >
                          {site.email}
                        </a>
                      ) : (
                        <p className="mt-1 text-[0.9rem] text-white/45">
                          Send us a note using the enquiry form
                        </p>
                      )}
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                    <div>
                      <p className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">
                        Telephone
                      </p>
                      {contactConfigured.phone ? (
                        <a
                          href={`tel:${site.phone.replace(/\s/g, "")}`}
                          className="mt-1 block text-[0.95rem] text-white transition-colors hover:text-brand-yellow"
                        >
                          {site.phone}
                        </a>
                      ) : (
                        <p className="mt-1 text-[0.9rem] text-white/45">
                          Number shared on request
                        </p>
                      )}
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                    <div>
                      <p className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">
                        WhatsApp
                      </p>
                      {whatsappHref ? (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block text-[0.95rem] text-white transition-colors hover:text-brand-yellow"
                        >
                          {site.phone}
                        </a>
                      ) : (
                        <p className="mt-1 text-[0.9rem] text-white/45">
                          The business number is shared once we reply
                        </p>
                      )}
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                    <div>
                      <p className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">
                        Office
                      </p>
                      <p className="mt-1 whitespace-pre-line text-[0.9rem] leading-relaxed text-white/70">
                        {contactConfigured.address
                          ? site.address
                          : "Address shared on request"}
                      </p>
                    </div>
                  </li>
                  {contactConfigured.social.instagram ? (
                    <li className="flex gap-4">
                      <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                      <div>
                        <p className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">
                          Instagram
                        </p>
                        <a
                          href={site.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block text-[0.95rem] text-white transition-colors hover:text-brand-yellow"
                        >
                          {`@${site.social.instagram.replace(/\/+$/, "").split("/").pop()}`}
                        </a>
                      </div>
                    </li>
                  ) : null}
                  <li className="flex gap-4 border-t border-white/10 pt-6">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={1.5} />
                    <div>
                      <p className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">
                        Business hours
                      </p>
                      <p className="mt-1 text-[0.9rem] text-white/70">{site.hours}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="mt-6 border border-ink/10 p-7">
                <p className="font-display text-[0.64rem] uppercase tracking-[0.2em] text-ink/40">
                  What happens next
                </p>
                <p className="mt-4 text-[0.8rem] leading-relaxed text-ink/55">
                  Every business enquiry receives a reply within two working days.
                </p>
                <ol className="mt-6 space-y-5">
                  {[
                    {
                      label: "Review",
                      text: "We read the brief and the markets involved.",
                      icon: ClipboardList,
                    },
                    {
                      label: "Respond",
                      text: "A member of the team replies with questions or a direction.",
                      icon: MessagesSquare,
                    },
                    {
                      label: "Plan",
                      text: "If it fits, we shape a recommendation and a plan.",
                      icon: Route,
                    },
                  ].map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <li key={step.label} className="group flex gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-yellow/60 font-display text-[0.6rem] tracking-[0.12em] text-brand-yellow transition-colors duration-500 group-hover:bg-brand-yellow group-hover:text-navy">
                          <Icon className="h-4 w-4" strokeWidth={1.6} />
                        </span>
                        <div>
                          <p className="font-display text-[0.7rem] uppercase tracking-[0.16em] text-ink/45">
                            {step.label}
                          </p>
                          <p className="mt-1 text-[0.85rem] leading-relaxed text-ink/60">
                            {step.text}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-6 flex items-start gap-2 border-t border-ink/10 pt-5 text-[0.75rem] leading-relaxed text-ink/40">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Details are used only to respond to your enquiry and are handled in
                  line with our{" "}
                  <Link href="/privacy" className="underline underline-offset-2 hover:text-navy">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-navy/60">Before you write</p>
            <h2 className="mt-4 font-display text-display-sm font-medium uppercase text-navy">
              Common
              <br />
              questions.
            </h2>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-ink/55">
              A few practical answers about working with Crossword Media. Anything
              else, ask directly.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={contactFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}

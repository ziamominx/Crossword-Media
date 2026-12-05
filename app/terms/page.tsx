import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms governing use of the Crossword Media website and the submission of business enquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Terms &amp;</>}
        accent="conditions."
        description="The basis on which this website and its content may be used."
        crumbs={[{ name: "Terms & Conditions", path: "/terms" }]}
        size="compact"
      />

      <section className="bg-white py-16 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="sticky top-28 border-l-2 border-brand-yellow pl-5">
              <p className="text-[0.66rem] uppercase tracking-[0.2em] text-ink/40">
                Last updated
              </p>
              <p className="mt-1.5 text-[0.88rem] text-navy">December 2026</p>
              <p className="mt-6 text-[0.8rem] leading-relaxed text-ink/50">
                These terms are a working template. Crossword Media should have them
                reviewed for its registered entity and governing law before launch.
              </p>
            </div>
          </aside>

          <div className="prose-editorial max-w-none lg:col-span-8">
            <h2>Use of this website</h2>
            <p>
              This website is provided for information about Crossword Media and its
              capabilities. You may browse, print or share pages for legitimate business
              purposes. You may not copy, republish or resell substantial parts of the
              content, or use the site in a way that interferes with its operation or
              security.
            </p>

            <h2>Information and illustrative content</h2>
            <p>
              Content on this website is provided in good faith for general information.
              Where a project, article or visual is labelled as illustrative or sample
              content, it is not a completed client campaign, a testimonial or a
              performance claim. No claim of ownership over advertising inventory,
              media permissions, airline or railway partnerships, celebrity
              relationships, awards or geographic coverage is made unless expressly
              stated and confirmed in writing.
            </p>
            <p>
              Nothing on this website constitutes a guarantee of reach, engagement,
              conversions, revenue, coverage or any other campaign outcome.
            </p>

            <h2>Enquiries</h2>
            <p>
              Submitting an enquiry does not create a contract or a client relationship.
              Any engagement is governed by a separate written agreement, including
              scope, fees, timelines and deliverables. Information submitted through the
              enquiry form is handled as described in the{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>

            <h2>Intellectual property</h2>
            <p>
              The Crossword Media name, wordmark, design system and original written
              content on this website are the property of Crossword Media or its
              licensors. Third-party marks referenced on the site remain the property of
              their respective owners. Photography on this build is either generated for
              the project or supplied by the client; replace licensed assets as
              required before commercial launch.
            </p>

            <h2>Third-party links and services</h2>
            <p>
              Links to third-party websites, messaging services or platforms are
              provided for convenience. We do not control those services and are not
              responsible for their content, availability or privacy practices.
            </p>

            <h2>Availability</h2>
            <p>
              We aim to keep this website available and accurate, but we do not warrant
              uninterrupted access or that every page is free of error. We may change,
              suspend or withdraw any part of the site without notice.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              To the extent permitted by law, Crossword Media is not liable for indirect
              or consequential loss arising from use of this website. Nothing in these
              terms excludes liability that cannot lawfully be excluded.
            </p>

            <h2>Governing law</h2>
            <p>
              The governing law and jurisdiction applicable to these terms will be
              confirmed by Crossword Media alongside its registered entity details. Until
              then, this section is a placeholder and should not be relied on as a final
              legal position.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms can be sent through the{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

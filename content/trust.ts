/**
 * Trust content: client logos, partners and testimonials.
 *
 * Nothing is displayed on the website unless it is genuinely approved. Both
 * collections ship empty by design — the components that consume them have
 * empty states and are CMS-ready. Add real, written-approved entries only.
 */

export type ClientLogo = {
  name: string;
  src: string;
  alt: string;
  href?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  company: string;
  image?: string;
  approved: boolean;
};

/** Add approved client logos here. Empty renders the editorial statement. */
export const clientLogos: ClientLogo[] = [];

/** Add approved testimonials here. Hidden entirely while empty. */
export const testimonials: Testimonial[] = [];

export const trustStatement = {
  eyebrow: "Clients & Partnerships",
  headline: ["Building connections.", "Creating opportunities."],
  body: "Crossword Media works with businesses across categories and markets. Client names, partner marks and testimonials appear on this website only with written approval — so this space stays deliberately quiet until they are supplied.",
};

export const philosophyStatement = {
  eyebrow: "Our philosophy",
  quote:
    "A brand is not what it says about itself. It is what people remember when the campaign is over.",
  body: "That is the standard we work to: communication with a clear point of view, placed where it can actually be seen, and built to leave something behind.",
};

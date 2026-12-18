/**
 * Site-wide configuration.
 *
 * Every value here is editable without touching a component. Values marked
 * `PLACEHOLDER` have not been supplied by Crossword Media — replace them in
 * `.env.local` (or directly here) before launch. No contact detail, social
 * profile or certification on this website is invented as a real one.
 */

export const site = {
  name: "Crossword Media",
  legalName: "Crossword Media",
  tagline: "Connecting Brands. Creating Impact.",
  description:
    "Crossword Media is an integrated media and brand solutions company connecting businesses with audiences through media platforms, digital campaigns, content, public relations and influential partnerships.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.crosswordmedia.com",
  locale: "en_GB",
  /** Named contact shown on the contact page and in the footer. */
  contact: {
    name: process.env.NEXT_PUBLIC_CONTACT_NAME || "Sajeed Momin",
    role: process.env.NEXT_PUBLIC_CONTACT_ROLE || "GM - Marketing & Sales",
    unit:
      process.env.NEXT_PUBLIC_CONTACT_UNIT ||
      "Track & Trend: Vande Bharat | Shatabdi Express",
  },
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sajeed@crosswordmedia.in",
  /** Team mailbox and general contact shown below the named contact. */
  team: {
    name: process.env.NEXT_PUBLIC_TEAM_NAME || "Team Crossword Media",
    email:
      process.env.NEXT_PUBLIC_TEAM_EMAIL || "info@crosswordmedia.in",
  },
  /** Display format; `tel:` links strip spaces. */
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 8454849294",
  /** Digits only, international format. Empty hides WhatsApp entry points. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918454849294",
  whatsappMessage:
    "Hello Crossword Media, I would like to discuss a business enquiry.",
  address:
    process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "Mumbai, Maharashtra, India",
  hours:
    process.env.NEXT_PUBLIC_BUSINESS_HOURS || "Monday – Friday, 10:00 – 18:30",
  social: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "",
  },
} as const;

export const contactConfigured = {
  email: !site.email.endsWith(".example"),
  phone: !site.phone.includes("0000"),
  whatsapp: Boolean(site.whatsapp),
  address: Boolean(site.address),
  social: {
    linkedin: Boolean(site.social.linkedin),
    instagram: Boolean(site.social.instagram),
    facebook: Boolean(site.social.facebook),
    youtube: Boolean(site.social.youtube),
  },
};

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`
  : "";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/our-work" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  quickLinks: primaryNav,
  services: [
    { label: "Connecting Audiences", href: "/services/connecting-audiences" },
    {
      label: "Digital & Social Media",
      href: "/services/digital-social-media",
    },
    { label: "Brands & Influencers", href: "/services/brands-influencers" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

export const enquiryServices = [
  "Connecting Audiences",
  "Railway Media",
  "In-Flight Media",
  "In-train Advertising",
  "Platform Media",
  "Outdoor Advertising",
  "Transit Displays",
  "Digital & Performance Marketing",
  "Social Media",
  "Digital Media",
  "Performance Campaigns",
  "Brand Integration",
  "Influencer Marketing",
  "PR & Content",
  "Interviews",
  "Public Relations",
  "Podcasts",
  "Personal Branding",
  "Award Events",
  "Celebrity Integration",
  "Multiple Services",
  "Other",
];

export const enquiryObjectives = [
  "Brand awareness",
  "Product or service launch",
  "Lead generation",
  "Corporate visibility",
  "Executive or personal visibility",
  "Audience engagement",
  "Regional campaign",
  "Brand partnership",
  "Other",
];

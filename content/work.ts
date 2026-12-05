/**
 * Portfolio collection.
 *
 * IMPORTANT: No client campaign, result or relationship has been supplied by
 * Crossword Media. Every entry therefore carries `isSample: true` and is
 * presented on the website as a clearly labelled illustrative capability
 * demonstration. Replace these documents with real, approved case studies
 * (set `isSample: false` and add verified results) when available.
 */

export type ProjectCategory =
  | "Media & Advertising"
  | "Digital Marketing"
  | "PR & Content"
  | "Brand Experiences";

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Media & Advertising",
  "Digital Marketing",
  "PR & Content",
  "Brand Experiences",
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  industry: string;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  objective: string;
  challenge: string;
  strategy: string;
  services: string[];
  execution: string[];
  results: string[];
  relatedServices: { label: string; href: string }[];
  isSample: boolean;
};

export const projects: Project[] = [
  {
    slug: "transit-launch-network",
    title: "Transit Network Launch",
    client: "Sample client — consumer brand",
    category: "Media & Advertising",
    industry: "Consumer & Lifestyle",
    year: "Illustrative",
    image: "/images/hero-transit.jpg",
    imageAlt: "Railway station platform with digital advertising screens at dusk",
    summary:
      "A launch framework showing how a new consumer product could build repeated visibility across a commuter rail corridor.",
    objective:
      "Introduce a new product to daily commuters within a specific city corridor and create enough repetition for the name to be recognised.",
    challenge:
      "A short launch window, a broad audience and the need to avoid the fragmentation of a purely digital buy.",
    strategy:
      "Concentrate visibility in the environments the audience passes through twice a day, then extend the same creative idea into social and short-form video so the campaign is recognised rather than merely seen.",
    services: ["Railway Media", "Platform Media", "Social Media", "Transit Displays"],
    execution: [
      "Mapped a station and platform selection around the target commuter corridor.",
      "Adapted one campaign idea into static, digital and social formats.",
      "Sequenced a four-week burst with a digital always-on layer running alongside.",
      "Reviewed delivery at the end of each week to adjust the digital layer.",
    ],
    results: [
      "Illustrative structure only — no verified delivery data exists for this demonstration.",
      "Real case studies will publish measured outcomes once supplied and approved by the client.",
    ],
    relatedServices: [
      { label: "Connecting Audiences", href: "/services/connecting-audiences" },
      { label: "Digital & Social Media", href: "/services/digital-social-media" },
    ],
    isSample: true,
  },
  {
    slug: "always-on-social-programme",
    title: "Always-On Social Programme",
    client: "Sample client — BFSI brand",
    category: "Digital Marketing",
    industry: "BFSI",
    year: "Illustrative",
    image: "/images/digital-studio.jpg",
    imageAlt: "A studio desk with monitors showing analytics and social content",
    summary:
      "A content operating model for a financial brand that needs consistency, compliance and a recognisable point of view.",
    objective:
      "Replace sporadic posting with a reliable monthly content rhythm that supports trust and product consideration.",
    challenge:
      "Multiple approval stakeholders, strict compliance requirements and a category where generic content is ignored.",
    strategy:
      "Build a small number of repeatable content pillars, define a clear review workflow, and produce in monthly batches so approvals never block publication.",
    services: ["Social Media", "Digital Media", "Brand Integration"],
    execution: [
      "Defined three content pillars tied to customer questions rather than product features.",
      "Set a two-stage review workflow with a compliance checklist.",
      "Produced monthly batches of static, carousel and short-video assets.",
      "Amplified the strongest organic pieces with targeted paid support.",
    ],
    results: [
      "Illustrative structure only — no performance figures are reported for this demonstration.",
      "Any future metrics will be platform-reported and clearly dated.",
    ],
    relatedServices: [
      { label: "Digital & Social Media", href: "/services/digital-social-media" },
    ],
    isSample: true,
  },
  {
    slug: "executive-visibility-series",
    title: "Executive Visibility Series",
    client: "Sample client — technology business",
    category: "PR & Content",
    industry: "Technology & Startups",
    year: "Illustrative",
    image: "/images/pr-studio.jpg",
    imageAlt: "Podcast studio with a microphone and warm studio lighting",
    summary:
      "An interview and podcast programme designed to give a founder a credible, consistent public voice.",
    objective:
      "Establish the founder as a credible commentator on their category, supporting both commercial credibility and hiring.",
    challenge:
      "Strong expertise but no media experience, no existing narrative and limited time available for appearances.",
    strategy:
      "Create a single master narrative with modular proof points, then record once and distribute across interview, podcast and social formats.",
    services: ["Interviews", "Podcasts", "Personal Branding", "Public Relations"],
    execution: [
      "Developed a positioning document and ten core talking points.",
      "Ran a media preparation session before the first recording.",
      "Recorded a long-form conversation and cut it into short-form clips.",
      "Sequenced placements across a quarter rather than in a single burst.",
    ],
    results: [
      "Illustrative structure only. No coverage, audience or outcome claims are made.",
      "Publication names and performance will only appear once verified and approved.",
    ],
    relatedServices: [
      { label: "Brands & Influencers", href: "/services/brands-influencers" },
    ],
    isSample: true,
  },
  {
    slug: "airport-arrivals-takeover",
    title: "Arrivals Takeover",
    client: "Sample client — travel & hospitality",
    category: "Media & Advertising",
    industry: "Travel, Tourism & Hospitality",
    year: "Illustrative",
    image: "/images/airport.jpg",
    imageAlt: "Airport departure hall at golden hour with aircraft visible",
    summary:
      "A destination campaign framework for reaching travellers at the moment of arrival and departure.",
    objective:
      "Increase consideration among inbound travellers during a peak season.",
    challenge:
      "Seasonality, a premium audience and a need for creative that works at a glance in a busy terminal.",
    strategy:
      "Use arrival and departure environments for reach and context, supported by digital retargeting and creator content that carries the same visual language.",
    services: ["In-Flight Media", "Digital Media", "Influencer Marketing"],
    execution: [
      "Selected terminal and in-flight formats around peak arrival windows.",
      "Built a visual system that reads clearly at distance and in motion.",
      "Aligned creator content with the in-market creative treatment.",
      "Planned digital support around the same travel-intent audiences.",
    ],
    results: [
      "Illustrative structure only — no verified campaign data accompanies this demonstration.",
    ],
    relatedServices: [
      { label: "Connecting Audiences", href: "/services/connecting-audiences" },
      { label: "Digital & Social Media", href: "/services/digital-social-media" },
    ],
    isSample: true,
  },
  {
    slug: "creator-led-product-reveal",
    title: "Creator-Led Product Reveal",
    client: "Sample client — consumer & lifestyle",
    category: "Brand Experiences",
    industry: "Consumer & Lifestyle",
    year: "Illustrative",
    image: "/images/digital-studio.jpg",
    imageAlt: "A creator's desk with a smartphone and laptop",
    summary:
      "A creator collaboration model for a product launch, structured around audience fit rather than follower volume.",
    objective:
      "Generate authentic discovery for a new product among a specific lifestyle audience.",
    challenge:
      "A category saturated with paid posts, and an audience that discounts anything that looks like an advert.",
    strategy:
      "Select a small group of creators with genuine category credibility, brief them on the product truth rather than a script, and let the formats stay native to each channel.",
    services: ["Influencer Marketing", "Social Media", "Brand Integration"],
    execution: [
      "Screened creators on audience overlap, engagement quality and content fit.",
      "Issued a creative brief with mandatory disclosures and clear usage terms.",
      "Coordinated a staggered reveal across a two-week window.",
      "Repurposed approved creator assets in the brand's own paid activity.",
    ],
    results: [
      "Illustrative structure only. No creator names, reach or sales figures are claimed.",
    ],
    relatedServices: [
      { label: "Digital & Social Media", href: "/services/digital-social-media" },
    ],
    isSample: true,
  },
  {
    slug: "recognition-platform-partnership",
    title: "Recognition Platform Partnership",
    client: "Sample client — professional services",
    category: "Brand Experiences",
    industry: "Education & Professional Services",
    year: "Illustrative",
    image: "/images/media-train.jpg",
    imageAlt: "Premium interior environment prepared for a corporate event",
    summary:
      "An award and event association framework that positions a professional brand alongside category excellence.",
    objective:
      "Strengthen category authority and create a reason for client and prospect conversations.",
    challenge:
      "Awards are crowded, and association only works if the brand is genuinely visible and the story is credible.",
    strategy:
      "Treat the event as a communication platform rather than a logo placement: entry narrative, on-stage presence, content capture and follow-up all planned together.",
    services: ["Award Events", "Public Relations", "Interviews", "Social Media"],
    execution: [
      "Reviewed category eligibility and prepared the entry narrative.",
      "Planned visibility formats with the organiser under their terms.",
      "Captured interviews and event content for post-event distribution.",
      "Built a follow-up sequence for clients and prospects.",
    ],
    results: [
      "Illustrative structure only. No award, organiser or partnership is claimed.",
    ],
    relatedServices: [
      { label: "Brands & Influencers", href: "/services/brands-influencers" },
    ],
    isSample: true,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 3) {
  const current = getProject(slug);
  if (!current) return projects.slice(0, limit);
  const sameCategory = projects.filter(
    (project) => project.slug !== slug && project.category === current.category,
  );
  const rest = projects.filter(
    (project) => project.slug !== slug && project.category !== current.category,
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

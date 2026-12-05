export type Industry = {
  slug: string;
  name: string;
  shortName: string;
  icon:
    | "building"
    | "landmark"
    | "plane"
    | "health"
    | "shopping"
    | "graduation"
    | "cpu";
  overview: string;
  audience: string;
  opportunities: string[];
  services: string[];
};

export const industries: Industry[] = [
  {
    slug: "real-estate-infrastructure",
    name: "Real Estate & Infrastructure",
    shortName: "Real Estate",
    icon: "building",
    overview:
      "Property and infrastructure brands sell more than square footage — they sell location, confidence and future value. Communication has to make an abstract promise feel tangible.",
    audience:
      "Buyers, investors, channel partners and institutional stakeholders who research carefully and compare before they commit.",
    opportunities: [
      "Location-led outdoor and transit visibility near the project catchment",
      "Project launch campaigns across digital and out-of-home",
      "Founder and leadership interviews that build developer credibility",
      "Walkthrough and progress content for social channels",
    ],
    services: ["Outdoor Advertising", "Social Media", "Performance Campaigns", "Interviews"],
  },
  {
    slug: "bfsi",
    name: "Banking, Financial Services & Insurance",
    shortName: "BFSI",
    icon: "landmark",
    overview:
      "Financial brands operate in a category where trust is the product. Every message has to be clear, compliant and consistent across every environment.",
    audience:
      "Retail customers, SME owners and corporate decision-makers who need reassurance before they act.",
    opportunities: [
      "Brand trust campaigns across premium commuter and travel environments",
      "Product explainers and educational digital content",
      "Executive visibility on regulation, inclusion and market outlook",
      "Performance campaigns for qualified enquiry generation",
    ],
    services: ["Railway Media", "In-Flight Media", "Digital Media", "Public Relations"],
  },
  {
    slug: "travel-tourism-hospitality",
    name: "Travel, Tourism & Hospitality",
    shortName: "Travel & Hospitality",
    icon: "plane",
    overview:
      "Travel decisions are emotional and highly visual. The brands that win are the ones that make the destination or experience feel immediate.",
    audience:
      "Leisure travellers, business travellers, planners and partners comparing options across many touchpoints.",
    opportunities: [
      "In-flight and airport visibility at the point of destination consideration",
      "Cinematic destination content built for social and digital",
      "Influencer and creator collaborations with genuine travel audiences",
      "Seasonal campaign bursts around peak booking windows",
    ],
    services: ["In-Flight Media", "Digital Media", "Influencer Marketing", "Podcasts"],
  },
  {
    slug: "healthcare-wellness",
    name: "Healthcare & Wellness",
    shortName: "Healthcare",
    icon: "health",
    overview:
      "Health communication carries a duty of accuracy. Credibility, clarity and sensitivity matter more than volume, and claims must be supportable.",
    audience:
      "Patients, caregivers, referring professionals and institutional partners seeking trustworthy information.",
    opportunities: [
      "Expert-led interviews and educational content",
      "Doctor and specialist personal branding programmes",
      "Awareness campaigns with carefully reviewed messaging",
      "Community and event-based engagement",
    ],
    services: ["Interviews", "Personal Branding", "Public Relations", "Social Media"],
  },
  {
    slug: "consumer-lifestyle",
    name: "Consumer & Lifestyle",
    shortName: "Consumer",
    icon: "shopping",
    overview:
      "Consumer brands live in a crowded attention market. Distinctiveness, repetition and cultural relevance decide whether a launch is noticed.",
    audience:
      "Broad consumer segments influenced by social proof, creators, retail presence and everyday environments.",
    opportunities: [
      "Transit and outdoor campaigns for repeated everyday visibility",
      "Creator-led launches and product seeding",
      "Social content systems built for always-on presence",
      "Retail-adjacent and event activation support",
    ],
    services: ["Transit Displays", "Outdoor Advertising", "Influencer Marketing", "Brand Integration"],
  },
  {
    slug: "education-professional-services",
    name: "Education & Professional Services",
    shortName: "Education",
    icon: "graduation",
    overview:
      "Education and professional service brands are chosen on outcomes and trust. The communication challenge is to make expertise visible and verifiable.",
    audience:
      "Prospective students, parents, employers and professional clients evaluating credibility and outcomes.",
    opportunities: [
      "Thought leadership and faculty visibility programmes",
      "Admissions and intake campaigns across digital channels",
      "Student and alumni story content",
      "Performance campaigns focused on qualified enquiries",
    ],
    services: ["Performance Campaigns", "Podcasts", "Personal Branding", "Digital Media"],
  },
  {
    slug: "technology-startups",
    name: "Technology & Startups",
    shortName: "Technology",
    icon: "cpu",
    overview:
      "Technology brands move quickly and often need to explain something new. Clear positioning and credible storytelling separate signal from noise.",
    audience:
      "Early adopters, enterprise buyers, investors, talent and ecosystem partners.",
    opportunities: [
      "Founder positioning and launch narratives",
      "Product explainer content across digital and video",
      "Performance campaigns for trials, demos and pipeline",
      "Industry commentary and interview placement",
    ],
    services: ["Brand Integration", "Performance Campaigns", "Interviews", "Podcasts"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

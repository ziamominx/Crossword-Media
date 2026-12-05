/**
 * Service architecture — the single source of truth for the three business
 * verticals, their capabilities and the three service landing pages.
 *
 * Shaped like a headless-CMS collection: each vertical maps 1:1 to a document
 * type, so swapping this file for Sanity/Strapi queries only changes the data
 * source, not the components.
 */

export type ServiceItem = {
  slug: string;
  name: string;
  short: string;
  description: string;
  formats: string[];
  applications: string[];
  image: string;
  imageAlt: string;
  icon: "rail" | "plane" | "train" | "platform" | "billboard" | "display" | "social" | "digital" | "performance" | "integration" | "influencer" | "interview" | "pr" | "podcast" | "personal" | "award" | "celebrity";
};

export type Vertical = {
  slug: string;
  path: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  cardImage: string;
  cardImageAlt: string;
  seo: { title: string; description: string };
  board: { src: string; alt: string };
  hero: {
    eyebrow: string;
    headline: string[];
    accent: string;
    description: string;
    cta: string;
  };
  overview: {
    headline: string[];
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  capabilities: ServiceItem[];
  campaignApplications: { title: string; description: string }[];
  why: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  closing: { headline: string[]; accent: string; label: string };
};

export const verticals: Vertical[] = [
  {
    slug: "connecting-audiences",
    path: "/services/connecting-audiences",
    number: "01",
    title: "Connecting Audiences",
    shortTitle: "Audiences",
    tagline: "Advertising in the environments where audiences already move.",
    summary:
      "Reach audiences across travel, transit and outdoor media environments through strategically positioned advertising opportunities.",
    cardImage: "/images/hero-transit.jpg",
    cardImageAlt:
      "A modern railway platform at dusk with illuminated digital advertising screens and commuters in motion",
    board: {
      src: "/brand/media-advertising.webp",
      alt: "Crossword Media media and advertising visual: railway, in-flight, platform and outdoor media environments",
    },
    seo: {
      title: "Connecting Audiences — Railway, In-Flight, Outdoor & Transit Media",
      description:
        "Crossword Media plans and coordinates advertising across railway, in-flight, platform, outdoor and transit display environments, built around the audience, geography and objective behind each campaign.",
    },
    hero: {
      eyebrow: "Crossword Media | Connecting Audiences",
      headline: ["Take your brand", "beyond"],
      accent: "the screen.",
      description:
        "Connect with audiences through travel, transit and outdoor media environments, with advertising opportunities designed to build brand visibility in the places people pass through every day.",
      cta: "Discuss a media campaign",
    },
    overview: {
      headline: ["Media that meets people", "where they move."],
      paragraphs: [
        "Audiences do not spend their day in one place. They commute, travel, wait, arrive and depart. Those transitions are some of the most attentive moments in a person's day — and some of the most valuable environments for a brand to be present.",
        "Crossword Media plans advertising around those environments: railway networks and platforms, in-train and in-flight formats, outdoor sites and transit displays. The objective is not simply visibility, but relevance — putting a message in front of the right audience at the right point in their journey.",
        "Each recommendation is built around the campaign brief: the audience, the geography, the duration, the creative format and the business outcome being pursued.",
      ],
      facts: [
        { label: "Planning", value: "Audience-first media selection" },
        { label: "Formats", value: "Static, digital and large-format" },
        { label: "Approach", value: "Single-market or multi-channel" },
      ],
    },
    capabilities: [
      {
        slug: "railway-media",
        name: "Railway Media",
        icon: "rail",
        short: "Advertising across railway environments",
        description:
          "Advertising opportunities across railway environments, from station concourses and entry points to the journeys passengers take every day. Railway audiences combine dwell time with high footfall, giving campaigns room to be seen more than once.",
        formats: [
          "Station concourse and entrance formats",
          "Digital and static display opportunities",
          "Large-format branding environments",
          "Multi-station campaign planning",
        ],
        applications: [
          "City-wide brand awareness",
          "Product launches with commuter audiences",
          "Corporate and institutional visibility",
        ],
        image: "/images/hero-transit.jpg",
        imageAlt:
          "Illuminated railway station concourse at dusk",
      },
      {
        slug: "in-flight-media",
        name: "In-Flight Media",
        icon: "plane",
        short: "Brand visibility across aviation environments",
        description:
          "Brand visibility opportunities across airline and aviation-related media environments, where a captive, premium audience is engaged for the duration of a flight. Formats can support both broad awareness and more considered brand storytelling.",
        formats: [
          "In-cabin print and seat-back opportunities",
          "Inflight entertainment and screen adjacencies",
          "Airport and departure-environment visibility",
          "Premium audience-led placements",
        ],
        applications: [
          "Premium and business audience campaigns",
          "Destination and tourism promotion",
          "Long-form brand storytelling",
        ],
        image: "/images/airport.jpg",
        imageAlt: "Aircraft seen from an airport departure hall at golden hour",
      },
      {
        slug: "in-train-advertising",
        name: "In-train Advertising",
        icon: "train",
        short: "Formats inside the train environment",
        description:
          "Advertising formats within train environments, where passengers are seated and attentive for the length of their journey. In-carriage formats offer sustained exposure rather than a passing glance.",
        formats: [
          "Interior panel and carriage formats",
          "Seat-back and headrest opportunities",
          "Digital screens within carriages",
          "Route-specific carriage campaigns",
        ],
        applications: [
          "Considered, longer-dwell messaging",
          "Regional and intercity campaigns",
          "Service and offer communication",
        ],
        image: "/images/media-train.jpg",
        imageAlt: "Luxury train carriage interior with warm lighting",
      },
      {
        slug: "platform-media",
        name: "Platform Media",
        icon: "platform",
        short: "Presence on railway and transit platforms",
        description:
          "Advertising opportunities across railway and transit platforms, placed where waiting passengers naturally look. Platform formats combine repetition with proximity to the point of departure.",
        formats: [
          "Platform-facing display opportunities",
          "Shelter and waiting-area formats",
          "Digital screens and static panels",
          "Station-specific or network-wide plans",
        ],
        applications: [
          "High-frequency brand reinforcement",
          "Time-bound promotional campaigns",
          "Local and regional visibility",
        ],
        image: "/images/airport.jpg",
        imageAlt: "Passengers waiting in a modern transit terminal",
      },
      {
        slug: "outdoor-advertising",
        name: "Outdoor Advertising",
        icon: "billboard",
        short: "Large-format brand communication outdoors",
        description:
          "Brand communication through outdoor advertising environments, from high-traffic urban corridors to landmark sites. Outdoor formats are built for scale, recognition and repeated exposure.",
        formats: [
          "Billboard and large-format sites",
          "Street furniture and transit-adjacent formats",
          "Digital out-of-home opportunities",
          "Multi-site coverage plans",
        ],
        applications: [
          "Market entry and launch visibility",
          "Sustained brand awareness",
          "Regional and catchment campaigns",
        ],
        image: "/images/hero-transit.jpg",
        imageAlt: "Urban transit environment with large-format advertising light",
      },
      {
        slug: "transit-displays",
        name: "Transit Displays",
        icon: "display",
        short: "Digital and physical transit display formats",
        description:
          "Advertising opportunities through digital and physical transit display formats, giving campaigns flexibility in creative, scheduling and messaging. Digital displays support time-of-day and location-specific communication.",
        formats: [
          "Digital transit screen networks",
          "Static display and poster formats",
          "Time-of-day and daypart scheduling",
          "Creative versioning by location",
        ],
        applications: [
          "Dynamic, timely campaign messaging",
          "Multiple creative variants in one buy",
          "Retail and footfall-driven promotion",
        ],
        image: "/images/digital-studio.jpg",
        imageAlt: "Digital display environment with glowing screens",
      },
    ],
    campaignApplications: [
      {
        title: "Brand awareness",
        description: "Build recognition in the environments your audience passes through daily.",
      },
      {
        title: "Product launches",
        description: "Introduce a new product or service with concentrated, repeated visibility.",
      },
      {
        title: "Corporate visibility",
        description: "Strengthen institutional presence in key markets and business corridors.",
      },
      {
        title: "Regional campaigns",
        description: "Focus media weight on specific cities, routes or catchments.",
      },
      {
        title: "Consumer engagement",
        description: "Pair physical media with digital touchpoints to extend the conversation.",
      },
      {
        title: "Promotional campaigns",
        description: "Support seasonal offers and time-bound commercial priorities.",
      },
    ],
    why: [
      {
        title: "Physical audience touchpoints",
        description:
          "Media that exists in the real world, in the moments when audiences are out of the house and in motion.",
      },
      {
        title: "High-visibility environments",
        description:
          "Formats designed to be seen at scale, in locations where attention is not competing with infinite scroll.",
      },
      {
        title: "Multiple advertising formats",
        description:
          "Static, digital and large-format options that can be matched to the objective rather than the other way round.",
      },
      {
        title: "Integrated campaign potential",
        description:
          "Transit and outdoor media can be extended into digital, content and PR so the campaign works as one system.",
      },
      {
        title: "Customised media planning",
        description:
          "Plans shaped around audience, geography, timing and budget — not a fixed package.",
      },
    ],
    process: [
      { step: "01", title: "Understand", description: "Brief, audience, geography, timing and budget." },
      { step: "02", title: "Strategise", description: "Format selection and a media plan built around the objective." },
      { step: "03", title: "Execute", description: "Creative adaptation, scheduling and campaign coordination." },
      { step: "04", title: "Evaluate", description: "Review delivery against the agreed plan and available indicators." },
    ],
    faqs: [
      {
        question: "Do you own the advertising inventory you plan?",
        answer:
          "No claim of ownership is made on this website. Crossword Media plans and coordinates media opportunities; specific inventory, permissions and availability are confirmed per campaign and per market before anything is committed.",
      },
      {
        question: "Which cities or routes can you cover?",
        answer:
          "Coverage depends on the campaign and the media owner's current availability. Share your target cities, routes or regions in the enquiry and the team will confirm what can be planned.",
      },
      {
        question: "Can transit media be combined with digital campaigns?",
        answer:
          "Yes. Integrated plans are one of the core reasons to work with Crossword Media — outdoor and transit visibility can be paired with social, performance and content activity around the same idea.",
      },
      {
        question: "What creative formats do I need to supply?",
        answer:
          "Each format has its own specification. Once the plan is agreed, the team will provide the artwork requirements, sizes and deadlines for every placement.",
      },
      {
        question: "How is campaign performance measured?",
        answer:
          "Measurement depends on the format and what the media owner reports. Available delivery indicators are reviewed with you; where audience measurement is not provided, the site will not present estimates as fact.",
      },
    ],
    closing: {
      headline: ["Your brand deserves", "to be"],
      accent: "seen.",
      label: "Plan your media campaign",
    },
  },
  {
    slug: "digital-performance",
    path: "/services/digital-social-media",
    number: "02",
    title: "Digital & Social Media",
    shortTitle: "Digital",
    tagline: "Digital presence, built with intent and measured honestly.",
    summary:
      "Build digital presence, reach targeted audiences and create measurable campaign opportunities through modern digital strategies.",
    cardImage: "/images/digital-studio.jpg",
    cardImageAlt:
      "A dark creative studio desk with monitors showing campaign analytics and social content",
    board: {
      src: "/brand/digital-performance.webp",
      alt: "Crossword Media digital visual: social media, digital media, performance campaigns and influencer marketing",
    },
    seo: {
      title: "Digital & Social Media — End-to-End Solutions for Brands",
      description:
        "Social media, digital media, performance campaigns, brand integration and influencer collaborations, planned around a defined objective and reported honestly.",
    },
    hero: {
      eyebrow: "Crossword Media | Digital & Social Media",
      headline: ["Turn digital presence", "into brand"],
      accent: "momentum.",
      description:
        "We help brands build visibility, connect with relevant audiences and explore digital growth through social media, performance campaigns and influencer collaborations.",
      cta: "Discuss your digital strategy",
    },
    overview: {
      headline: ["Creative thinking.", "Digital reach.", "Meaningful engagement."],
      paragraphs: [
        "A digital presence is not a channel list. It is how a brand behaves in public: what it publishes, how it responds, where it appears and whether any of it moves a business objective.",
        "Crossword Media brings social strategy, digital media, performance planning and creator collaboration into one operating rhythm — a consistent point of view, executed across the platforms where the audience already spends time.",
        "We are deliberate about what can and cannot be promised. Creative quality, targeting discipline and iteration improve the odds; no honest partner guarantees reach, conversions or revenue before a campaign has run.",
      ],
      facts: [
        { label: "Planning", value: "Objective-led channel strategy" },
        { label: "Disciplines", value: "Social, media, performance, creators" },
        { label: "Reporting", value: "Platform metrics, reviewed openly" },
      ],
    },
    capabilities: [
      {
        slug: "social-media",
        name: "Social Media",
        icon: "social",
        short: "Strategy, content and platform presence",
        description:
          "Social media strategy, content planning, platform presence and campaign coordination. We define what the brand stands for on each platform, then build a publishing rhythm that can be sustained.",
        formats: [
          "Channel strategy and platform roles",
          "Monthly content planning and calendars",
          "Creative development and copywriting",
          "Community management and response guidelines",
        ],
        applications: [
          "Building a consistent brand voice",
          "Sustained organic presence",
          "Campaign amplification",
        ],
        image: "/images/digital-studio.jpg",
        imageAlt: "Social media content planning environment",
      },
      {
        slug: "digital-media",
        name: "Digital Media",
        icon: "digital",
        short: "Paid and owned media across digital platforms",
        description:
          "Digital communication opportunities across online platforms and media environments — from display and video to platform-native placements — planned around audience and context rather than volume alone.",
        formats: [
          "Display and video placements",
          "Platform-native social advertising",
          "Publisher and content partnerships",
          "Audience and interest targeting",
        ],
        applications: [
          "Reach and frequency planning",
          "Awareness across digital environments",
          "Support for always-on activity",
        ],
        image: "/images/digital-studio.jpg",
        imageAlt: "Digital media planning screens",
      },
      {
        slug: "performance-campaigns",
        name: "Performance Campaigns",
        icon: "performance",
        short: "Campaigns built around defined objectives",
        description:
          "Campaign planning focused on defined marketing objectives and measurable indicators. Budgets, audiences and creative are structured so that results can be read, questioned and improved.",
        formats: [
          "Search and platform performance campaigns",
          "Landing page and conversion planning",
          "Audience testing and creative iteration",
          "Budget pacing and optimisation reviews",
        ],
        applications: [
          "Lead generation",
          "Consideration and enquiry volume",
          "Efficient spend against a defined action",
        ],
        image: "/images/digital-studio.jpg",
        imageAlt: "Performance marketing analytics on a monitor",
      },
      {
        slug: "brand-integration",
        name: "Brand Integration",
        icon: "integration",
        short: "Connecting brands with relevant content",
        description:
          "Connecting brands with relevant digital content, platforms and creative opportunities, so the brand appears inside a context that already has the audience's attention.",
        formats: [
          "Content series and editorial partnerships",
          "Platform collaborations",
          "Native and integrated placements",
          "Co-created formats with creators or publishers",
        ],
        applications: [
          "Contextual relevance",
          "Audience borrowed from trusted voices",
          "Longer-form brand storytelling",
        ],
        image: "/images/pr-studio.jpg",
        imageAlt: "Content production environment",
      },
      {
        slug: "influencer-marketing",
        name: "Influencer Marketing",
        icon: "influencer",
        short: "Creator-led brand communication",
        description:
          "Influencer collaborations and creator-led brand communication, selected for audience fit and credibility rather than follower count alone. Every collaboration is agreed in writing before it goes live.",
        formats: [
          "Creator identification and fit assessment",
          "Briefing and creative direction",
          "Deliverable and usage coordination",
          "Disclosure and approval process",
        ],
        applications: [
          "Product discovery",
          "Audience trust and consideration",
          "Campaign reach extension",
        ],
        image: "/images/digital-studio.jpg",
        imageAlt: "Creator-led content production",
      },
    ],
    campaignApplications: [
      { title: "Brand awareness", description: "Consistent presence across the platforms that matter to your audience." },
      { title: "Lead generation", description: "Structured campaigns designed to generate qualified enquiries." },
      { title: "Product launches", description: "Coordinated creative and media around a single launch moment." },
      { title: "Audience engagement", description: "Content and community activity that invites a response, not just reach." },
      { title: "Digital visibility", description: "Improve how the brand appears in search and social discovery." },
      { title: "Influencer collaborations", description: "Creator partnerships built on audience fit and clear briefs." },
    ],
    why: [
      {
        title: "One connected digital plan",
        description:
          "Social, media and creator activity planned together so the message, audience and budget reinforce each other.",
      },
      {
        title: "Creative with a commercial purpose",
        description:
          "Ideas are judged on whether they serve the objective, not only on whether they look good in a presentation.",
      },
      {
        title: "Honest measurement",
        description:
          "We report the indicators the platforms actually provide, and are clear about what they can and cannot tell you.",
      },
      {
        title: "A sustainable operating rhythm",
        description:
          "Content systems that a real team can maintain, so momentum does not end when the launch does.",
      },
      {
        title: "Transparent collaboration",
        description:
          "Creators, usage rights and approvals are documented before publication, protecting both the brand and the publisher.",
      },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Objective setting, audience definition and current-state review." },
      { step: "02", title: "Planning", description: "Platform roles, budget structure and measurement framework." },
      { step: "03", title: "Creative development", description: "Concepts, assets and copy built for each placement." },
      { step: "04", title: "Execution", description: "Launch, monitor and optimise against agreed indicators." },
      { step: "05", title: "Review", description: "Performance review with clear next steps, not just a dashboard." },
    ],
    faqs: [
      {
        question: "Can you guarantee a certain number of followers or leads?",
        answer:
          "No. Promising guaranteed reach, followers, conversions or revenue before a campaign runs is not an honest way to work. We set targets, test carefully and report what the data shows.",
      },
      {
        question: "Do you work with our existing creative team?",
        answer:
          "Yes. The team can lead creative, adapt to brand guidelines from your in-house studio, or work alongside an existing agency and production partner.",
      },
      {
        question: "Which platforms do you work across?",
        answer:
          "Plans are based on where your audience is and what the objective requires — typically a combination of social platforms, search, display and content partnerships. Specific platforms are agreed during planning.",
      },
      {
        question: "How quickly can a campaign go live?",
        answer:
          "It depends on the scope, approvals and creative readiness. A focused always-on or performance campaign can often move faster than a multi-market launch. Timelines are agreed at the start of the engagement.",
      },
      {
        question: "Who owns the content and creative produced?",
        answer:
          "Ownership and usage rights are defined in the engagement agreement. Creator content usage and licensing are confirmed in writing before publication.",
      },
    ],
    closing: {
      headline: ["Ready to move", "your brand"],
      accent: "forward?",
      label: "Plan your digital campaign",
    },
  },
  {
    slug: "pr-content-brand-influence",
    path: "/services/brands-influencers",
    number: "03",
    title: "Brands & Influencers",
    shortTitle: "PR & Content",
    tagline: "Credibility built through conversations, content and presence.",
    summary:
      "Build visibility, credibility and meaningful brand associations through conversations, content, public relations and influential partnerships.",
    cardImage: "/images/pr-studio.jpg",
    cardImageAlt:
      "A premium podcast studio with a microphone and yellow armchairs under warm light",
    board: {
      src: "/brand/pr-brand-influence.webp",
      alt: "Crossword Media brand influence visual: interviews, public relations, podcasts, personal branding, award events and celebrity integration",
    },
    seo: {
      title: "Brands, Influencers & Podcasts — Content That Builds Influence",
      description:
        "Public relations, interviews, podcasts, personal branding, award events and celebrity integration, built to earn credibility instead of buying attention.",
    },
    hero: {
      eyebrow: "Crossword Media | Brands, Influencers & Podcasts",
      headline: ["Build visibility.", "Create conversations.", "Inspire"],
      accent: "influence.",
      description:
        "We help brands and individuals build credibility, strengthen public presence and create meaningful connections through public relations, content, conversations and influential partnerships.",
      cta: "Explore brand partnerships",
    },
    overview: {
      headline: ["Beyond visibility.", "Towards credibility."],
      paragraphs: [
        "Advertising buys attention. Credibility is earned through what a brand says, who says it with them, and whether the conversation is worth having. That is the work of PR, content and influence.",
        "Crossword Media develops editorial platforms, interview and podcast formats, executive visibility programmes, award associations and personality-led collaborations — each one designed to place the brand inside a conversation that already matters to its audience.",
        "The result is not a mention count. It is a body of context that makes the brand easier to trust, easier to recommend and easier to remember.",
      ],
      facts: [
        { label: "Formats", value: "Interviews, podcasts, editorial, events" },
        { label: "Focus", value: "Corporate and personal credibility" },
        { label: "Approach", value: "Narrative before announcement" },
      ],
    },
    capabilities: [
      {
        slug: "interviews",
        name: "Interviews",
        icon: "interview",
        short: "Interview opportunities and brand storytelling",
        description:
          "Interview opportunities and content-led brand storytelling, where a founder or executive speaks with clarity about the business, its thinking and its market. Good interviews create material that keeps working long after publication.",
        formats: [
          "Executive and founder interviews",
          "Editorial Q&A features",
          "Video interview production",
          "Long-form interview series",
        ],
        applications: [
          "Leadership visibility",
          "Corporate narrative building",
          "Market and category commentary",
        ],
        image: "/images/pr-studio.jpg",
        imageAlt: "A professional interview setting with microphone and seating",
      },
      {
        slug: "public-relations",
        name: "Public Relations",
        icon: "pr",
        short: "Strategic communication and public visibility",
        description:
          "Strategic communication and public visibility opportunities, built around a clear narrative rather than a series of disconnected announcements. Includes media relations planning, story development and message discipline.",
        formats: [
          "Narrative and messaging development",
          "Media relations planning",
          "Announcement and launch communication",
          "Reputation and issues preparedness",
        ],
        applications: [
          "Corporate reputation",
          "Launch and milestone communication",
          "Stakeholder and market confidence",
        ],
        image: "/images/airport.jpg",
        imageAlt: "Business travellers in a premium terminal environment",
      },
      {
        slug: "podcasts",
        name: "Podcasts",
        icon: "podcast",
        short: "Audio and video conversation formats",
        description:
          "Podcast collaborations, interviews and audio/video content opportunities. Conversation formats suit brands with something substantive to say and give audiences a reason to spend real time with the people behind them.",
        formats: [
          "Guest placement on relevant shows",
          "Branded podcast series",
          "Studio-recorded video conversations",
          "Clip distribution for social channels",
        ],
        applications: [
          "Thought leadership",
          "Deep audience engagement",
          "Reusable content library",
        ],
        image: "/images/pr-studio.jpg",
        imageAlt: "Podcast studio with microphone and headphones",
      },
      {
        slug: "personal-branding",
        name: "Personal Branding",
        icon: "personal",
        short: "Professional identity and thought leadership",
        description:
          "Building professional identity, visibility and thought leadership for founders, executives and specialists — with a point of view that is defensible, consistent and recognisably their own.",
        formats: [
          "Positioning and narrative development",
          "Editorial and social content programmes",
          "Speaking and interview preparation",
          "Profile and biography development",
        ],
        applications: [
          "Executive visibility",
          "Founder-led brand building",
          "Industry authority",
        ],
        image: "/images/pr-studio.jpg",
        imageAlt: "A professional preparing for a recorded conversation",
      },
      {
        slug: "award-events",
        name: "Award Events",
        icon: "award",
        short: "Recognition platforms and brand association",
        description:
          "Award events, recognition platforms and brand association opportunities that connect a brand with standards of excellence in its category — participation is always subject to the organiser's terms and the client's eligibility.",
        formats: [
          "Award participation planning",
          "Category and entry advisory",
          "Event visibility and partnership formats",
          "Post-event communication",
        ],
        applications: [
          "Category recognition",
          "Industry association",
          "Client and stakeholder engagement",
        ],
        image: "/images/airport.jpg",
        imageAlt: "A formal corporate event environment",
      },
      {
        slug: "celebrity-integration",
        name: "Celebrity Integration",
        icon: "celebrity",
        short: "Personality-led brand communication",
        description:
          "Potential celebrity and public personality collaborations for brand communication, evaluated on audience fit, values alignment and commercial clarity. Every association is negotiated and disclosed properly.",
        formats: [
          "Personality fit and audience assessment",
          "Campaign and endorsement formats",
          "Appearance and content collaborations",
          "Contracting and usage coordination",
        ],
        applications: [
          "Campaign attention",
          "Brand repositioning",
          "Event and launch moments",
        ],
        image: "/images/pr-studio.jpg",
        imageAlt: "A public personality being filmed in a studio",
      },
    ],
    campaignApplications: [
      { title: "Corporate reputation", description: "A consistent, credible narrative across media and public platforms." },
      { title: "Executive visibility", description: "Put the right leader in front of the right audience, with something worth saying." },
      { title: "Thought leadership", description: "Build a body of opinion and expertise the market can reference." },
      { title: "Public relations campaigns", description: "Planned communication around launches, milestones and market moments." },
      { title: "Brand storytelling", description: "Turn what the business actually does into narratives people remember." },
      { title: "Event partnerships", description: "Associate the brand with occasions where its audience is already present." },
      { title: "Celebrity collaborations", description: "Personality-led campaigns, selected for fit and agreed transparently." },
    ],
    why: [
      {
        title: "Narrative before announcement",
        description:
          "A clear story makes every interview, post and placement stronger. We start there, not with a press release.",
      },
      {
        title: "Credibility over volume",
        description:
          "One well-placed conversation can do more than fifty mentions. Quality of context is the measure.",
      },
      {
        title: "Content that keeps working",
        description:
          "Interviews and conversations are produced to be reused across channels, extending the value of the original moment.",
      },
      {
        title: "Careful association",
        description:
          "Partners, personalities and platforms are assessed for fit before any association is proposed.",
      },
      {
        title: "Discretion and preparation",
        description:
          "Media training, message discipline and clear approvals protect the people and brands in front of the audience.",
      },
    ],
    process: [
      { step: "01", title: "Discover", description: "Business context, audience, existing narrative and reputational priorities." },
      { step: "02", title: "Position", description: "Define the story, the proof points and the platforms that suit it." },
      { step: "03", title: "Prepare", description: "Messaging, media preparation and content production." },
      { step: "04", title: "Publish", description: "Coordinate interviews, placements, events and distribution." },
      { step: "05", title: "Sustain", description: "Repurpose, follow up and build the narrative over time." },
    ],
    faqs: [
      {
        question: "Can you guarantee media coverage or a specific publication?",
        answer:
          "No. Editorial decisions sit with the publication. We can develop stories worth covering, prepare the spokesperson and manage the relationship, but coverage is never guaranteed.",
      },
      {
        question: "Do you have existing relationships with celebrities or event organisers?",
        answer:
          "No specific relationship is claimed on this website. Where a collaboration is relevant, availability, terms and fit are reviewed with the client before anything is proposed publicly.",
      },
      {
        question: "Is personal branding only for founders?",
        answer:
          "No. It is relevant for executives, specialists, doctors, professionals and any individual whose credibility supports a commercial or professional objective.",
      },
      {
        question: "Can PR be combined with a paid media campaign?",
        answer:
          "Yes, and it is often stronger that way: earned credibility gives paid activity something to build on, while paid distribution extends the reach of earned content.",
      },
      {
        question: "How is success measured in PR?",
        answer:
          "Depending on the programme: quality and relevance of placements, message pull-through, audience engagement, and the business conversations that follow. We agree the measures before starting.",
      },
    ],
    closing: {
      headline: ["Let's create a", "stronger brand"],
      accent: "presence.",
      label: "Discuss a brand partnership",
    },
  },
];

export function getVertical(slug: string) {
  return verticals.find((vertical) => vertical.slug === slug);
}

export function servicePath(verticalSlug: string, serviceSlug: string) {
  return `/services/${verticalSlug}/${serviceSlug}`;
}

export function getVerticalService(verticalSlug: string, serviceSlug: string) {
  const vertical = getVertical(verticalSlug);
  if (!vertical) return undefined;
  const index = vertical.capabilities.findIndex(
    (capability) => capability.slug === serviceSlug,
  );
  if (index === -1) return undefined;
  return { vertical, service: vertical.capabilities[index], index };
}

export function findServiceByName(name: string) {
  for (const vertical of verticals) {
    const service = vertical.capabilities.find(
      (capability) => capability.name === name,
    );
    if (service) return { vertical, service };
  }
  return undefined;
}

export const serviceRoutes = verticals.flatMap((vertical) =>
  vertical.capabilities.map((service) => ({
    vertical: vertical.slug,
    service: service.slug,
  })),
);

export const verticalSummaries = verticals.map((vertical) => ({
  slug: vertical.slug,
  number: vertical.number,
  title: vertical.title,
  summary: vertical.summary,
  href: vertical.path,
  image: vertical.cardImage,
  imageAlt: vertical.cardImageAlt,
  services: vertical.capabilities.map((capability) => capability.name),
  serviceLinks: vertical.capabilities.map((capability) => ({
    name: capability.name,
    href: servicePath(vertical.slug, capability.slug),
  })),
  cta:
    vertical.slug === "connecting-audiences"
      ? "Explore connecting audiences"
      : vertical.slug === "digital-performance"
        ? "Explore digital solutions"
        : "Explore brand influence",
}));

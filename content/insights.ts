/**
 * Editorial collection.
 *
 * All articles are sample editorial written for this build and are labelled as
 * such on the website. They are not presented as reported industry news.
 */

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  isSample: boolean;
  body: ArticleBlock[];
  related?: string[];
};

export const insightCategories = [
  "All",
  "Media & Advertising",
  "Digital Marketing",
  "Public Relations",
  "Brand Strategy",
  "Content & Influence",
  "Industry Perspectives",
];

export const articles: Article[] = [
  {
    slug: "attention-is-a-place",
    title: "Attention is a place, not a number",
    excerpt:
      "Why the environment a message appears in still shapes how it is received — and what that means for media planning.",
    category: "Media & Advertising",
    author: "Crossword Media editorial",
    date: "2026-11-18",
    readingTime: "5 min read",
    image: "/images/hero-transit.jpg",
    imageAlt: "A railway platform at dusk with advertising screens and travellers",
    featured: true,
    isSample: true,
    body: [
      {
        type: "p",
        text: "Media planning has become very good at counting. Impressions, reach, frequency, viewability — the vocabulary of digital measurement is precise and endlessly available. What it struggles to describe is context: the difference between a message that interrupts someone and one that arrives where they already are.",
      },
      { type: "h2", text: "The environment does part of the work" },
      {
        type: "p",
        text: "A commuter waiting on a platform is not scrolling through an infinite feed. They are present, unoccupied and oriented toward the space around them. That state is different from the state in which most digital advertising is encountered, and it changes what a brand can say.",
      },
      {
        type: "p",
        text: "This is why outdoor and transit media still matter in an era of extraordinary digital precision. They do not compete for a fragment of attention; they occupy a moment that is already open.",
      },
      { type: "h2", text: "Place builds memory through repetition" },
      {
        type: "p",
        text: "A single large-format site is an event. The same creative seen twice a day for four weeks becomes familiarity. Repetition in a fixed environment creates a kind of memory that a scattered digital buy rarely achieves, because the audience returns to the same place with the same frame of mind.",
      },
      {
        type: "quote",
        text: "The most valuable thing physical media offers is not size. It is the predictability of the audience's routine.",
      },
      { type: "h2", text: "What this means in practice" },
      {
        type: "ul",
        items: [
          "Start with the audience's route through the day, not with the format list.",
          "Buy fewer locations with better creative rather than maximum coverage with generic artwork.",
          "Use digital to extend the same idea, so recognition compounds instead of resetting.",
          "Be honest about measurement: delivery is not the same as effect.",
        ],
      },
      {
        type: "p",
        text: "None of this makes digital less important. It makes the combination more interesting. A campaign that exists in the world and in the feed is harder to ignore than either on its own.",
      },
    ],
    related: ["the-brief-is-the-campaign", "digital-presence-is-not-a-channel-list"],
  },
  {
    slug: "the-brief-is-the-campaign",
    title: "The brief is the campaign",
    excerpt:
      "Most underperforming campaigns were decided before the first creative was made. A better brief is the cheapest improvement available.",
    category: "Brand Strategy",
    author: "Crossword Media editorial",
    date: "2026-10-29",
    readingTime: "4 min read",
    image: "/images/airport.jpg",
    imageAlt: "Travellers in a sunlit airport hall at golden hour",
    isSample: true,
    body: [
      {
        type: "p",
        text: "When a campaign disappoints, the post-rationalisation usually focuses on execution: the creative was not distinctive enough, the media was too fragmented, the landing page was slow. Sometimes that is true. More often, the work was answering a question nobody had properly asked.",
      },
      { type: "h2", text: "Three questions a brief has to answer" },
      {
        type: "ul",
        items: [
          "What business outcome are we trying to move, and by when?",
          "Whose behaviour needs to change, and what do they currently believe?",
          "What would have to be true for this campaign to be considered a success?",
        ],
      },
      {
        type: "p",
        text: "A brief that answers those questions gives creative a target and media a logic. One that says 'build awareness' and lists every channel gives neither, and the resulting work tends to look like everything else in the category.",
      },
      { type: "h2", text: "Specificity is not restriction" },
      {
        type: "p",
        text: "There is a persistent myth that tight briefs produce dull work. In practice the opposite holds: constraints create the conditions for a clear idea. The most distinctive campaigns usually began with an uncomfortably specific sentence about who they were for and what needed to change.",
      },
      { type: "h2", text: "Write it down before you buy anything" },
      {
        type: "p",
        text: "A one-page brief agreed by marketing, commercial and creative stakeholders costs almost nothing and prevents the most expensive mistakes. It is also the document the campaign will eventually be judged against — which is precisely why it should exist before the media is booked.",
      },
    ],
    related: ["attention-is-a-place", "measuring-what-matters"],
  },
  {
    slug: "digital-presence-is-not-a-channel-list",
    title: "Digital presence is not a channel list",
    excerpt:
      "Posting on five platforms is not a strategy. Deciding what the brand stands for is.",
    category: "Digital Marketing",
    author: "Crossword Media editorial",
    date: "2026-10-07",
    readingTime: "5 min read",
    image: "/images/digital-studio.jpg",
    imageAlt: "A dark studio desk with a laptop and monitor showing analytics",
    isSample: true,
    body: [
      {
        type: "p",
        text: "Ask a brand team what their digital strategy is and you will often get a list: Instagram, LinkedIn, YouTube, a newsletter, some paid social. These are channels. A strategy would explain why each one exists, who it serves and what it is meant to achieve.",
      },
      { type: "h2", text: "Every platform has a job" },
      {
        type: "p",
        text: "A platform that does not have a defined job will absorb budget and attention without returning either. LinkedIn may exist to build commercial credibility. Instagram may exist to show the product in use. Search may exist to capture people who already know what they want. These are different jobs with different measures.",
      },
      { type: "h2", text: "Consistency beats volume" },
      {
        type: "p",
        text: "Audiences do not experience a content calendar. They experience fragments, at random moments, over months. The question is whether those fragments accumulate into something recognisable. That requires a stable point of view more than a high posting frequency.",
      },
      {
        type: "quote",
        text: "If the only thing connecting your posts is the logo, you have a visual identity, not a voice.",
      },
      { type: "h2", text: "Build for the team you have" },
      {
        type: "p",
        text: "The most common failure mode in social media is a plan that requires more production than the organisation can sustain. Ambitious launch content collapses into silence by month three. A smaller, repeatable format published consistently will outperform a spectacular one that cannot be maintained.",
      },
      {
        type: "ul",
        items: [
          "Define two or three repeatable content formats you can produce every month.",
          "Give each platform one clear role.",
          "Agree an approval workflow before the first post, not after the first delay.",
          "Review quarterly with real numbers and adjust the format, not just the frequency.",
        ],
      },
    ],
    related: ["attention-is-a-place", "influencer-marketing-beyond-follower-count"],
  },
  {
    slug: "influencer-marketing-beyond-follower-count",
    title: "Influencer marketing beyond the follower count",
    excerpt:
      "Audience fit, disclosure and creative freedom decide whether a creator collaboration works.",
    category: "Content & Influence",
    author: "Crossword Media editorial",
    date: "2026-09-16",
    readingTime: "4 min read",
    image: "/images/pr-studio.jpg",
    imageAlt: "A studio microphone and headphones in warm light",
    isSample: true,
    body: [
      {
        type: "p",
        text: "Creator marketing is now a default line item, and the selection process is still frequently reduced to a single number. Follower count tells you how large an audience is. It says very little about whether that audience cares, trusts the creator, or is relevant to the product.",
      },
      { type: "h2", text: "Start with overlap, not scale" },
      {
        type: "p",
        text: "A mid-sized creator whose audience genuinely matches the brand will usually outperform a much larger account with broad, uninterested reach. Look at comment quality, recurring themes, audience questions and the consistency of engagement rather than the percentage alone.",
      },
      { type: "h2", text: "Brief the truth, not the script" },
      {
        type: "p",
        text: "Audiences are highly attuned to advertising that has been read from a document. The most effective briefs explain the product, the audience and the one thing that must be communicated — then allow the creator to say it their way.",
      },
      { type: "h2", text: "Disclosure is not optional" },
      {
        type: "p",
        text: "Clear, visible disclosure protects the audience, the creator and the brand. It also tends to improve performance, because audiences reward transparency and discount what appears to be concealed.",
      },
      {
        type: "ul",
        items: [
          "Agree deliverables, usage rights and exclusivity in writing.",
          "Confirm disclosure requirements for each market and platform.",
          "Plan for how approved assets will be reused in paid media.",
          "Judge the collaboration on audience response, not only reach.",
        ],
      },
    ],
    related: ["digital-presence-is-not-a-channel-list", "the-quiet-power-of-a-good-conversation"],
  },
  {
    slug: "the-quiet-power-of-a-good-conversation",
    title: "The quiet power of a good conversation",
    excerpt:
      "In a market saturated with announcements, long-form conversation is becoming the most credible format available.",
    category: "Public Relations",
    author: "Crossword Media editorial",
    date: "2026-08-21",
    readingTime: "5 min read",
    image: "/images/pr-studio.jpg",
    imageAlt: "A warm podcast studio set up for a recorded interview",
    isSample: true,
    body: [
      {
        type: "p",
        text: "A press release says what a company wants known. A conversation reveals how the people inside it actually think. For audiences trying to decide whether to trust a business, the second is considerably more useful.",
      },
      { type: "h2", text: "Time is the signal" },
      {
        type: "p",
        text: "Forty-five minutes is a meaningful commitment — for the speaker and for the listener. That mutual investment is part of why interview and podcast formats carry credibility that a fifteen-second advert cannot. The audience can hear whether there is substance behind the positioning.",
      },
      { type: "h2", text: "Preparation is invisible when it is done well" },
      {
        type: "p",
        text: "The best media appearances feel unforced. They are usually the result of careful preparation: a clear narrative, three or four proof points, examples that are specific, and the discipline to stop talking. Media training is not about sounding polished; it is about being useful to the audience.",
      },
      { type: "h2", text: "One recording, many assets" },
      {
        type: "p",
        text: "A single long-form conversation can generate clips, quotes, an article, a newsletter section and material for sales conversations. Approached as a content system rather than a one-off appearance, the return on the time invested is substantially higher.",
      },
      {
        type: "quote",
        text: "Credibility compounds when the same clear point of view appears in many places over time.",
      },
    ],
    related: ["influencer-marketing-beyond-follower-count", "the-brief-is-the-campaign"],
  },
  {
    slug: "measuring-what-matters",
    title: "Measuring what matters, and admitting what doesn't",
    excerpt:
      "A practical view of campaign measurement when the platforms will only tell you part of the story.",
    category: "Industry Perspectives",
    author: "Crossword Media editorial",
    date: "2026-07-30",
    readingTime: "6 min read",
    image: "/images/airport.jpg",
    imageAlt: "Aircraft wing above clouds at sunset",
    isSample: true,
    body: [
      {
        type: "p",
        text: "Every platform now ships with a dashboard, and every dashboard is designed to make its own channel look effective. The result is a reporting landscape full of numbers that are precise, comparable to nothing, and often disconnected from the business question that started the campaign.",
      },
      { type: "h2", text: "Agree the measures before the campaign" },
      {
        type: "p",
        text: "Measurement is a design decision, not an afterthought. If the objective is qualified enquiries, the measure is not impressions. If the objective is category recognition, a last-click conversion report will systematically undervalue the work. Decide which indicators will be trusted before anything goes live.",
      },
      { type: "h2", text: "Distinguish delivery from effect" },
      {
        type: "p",
        text: "Delivery metrics confirm that a placement ran. They do not confirm that anyone noticed, remembered or acted. Where attribution is not available — as is often the case for out-of-home and transit — the honest approach is to report delivery, describe the qualitative evidence, and avoid presenting assumptions as results.",
      },
      { type: "h2", text: "Triangulate" },
      {
        type: "ul",
        items: [
          "Platform data for delivery and engagement.",
          "First-party data for enquiry quality and conversion.",
          "Direct feedback from sales or front-desk teams for context.",
          "Period-over-period comparison instead of single-campaign snapshots.",
        ],
      },
      {
        type: "p",
        text: "The point is not to demand perfect attribution. It is to be clear about which part of the picture each number represents — and to say so plainly when the picture is incomplete.",
      },
    ],
    related: ["the-brief-is-the-campaign", "attention-is-a-place"],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 3) {
  return articles.filter((article) => article.slug !== slug).slice(0, limit);
}

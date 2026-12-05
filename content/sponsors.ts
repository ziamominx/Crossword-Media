/**
 * Sponsor / partner placements.
 *
 * One entry per sponsor feature shown on the website. Assets live in
 * `public/sponsors` (logo) and `public/videos` (film). Copy describes only what
 * the supplied material shows — no reach, impressions or results are claimed.
 */

export type SponsorFeature = {
  name: string;
  slug: string;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  eyebrow: string;
  title: string;
  route: string;
  format: string;
  body: string;
  image: { src: string; alt: string };
  video: {
    src: string;
    caption: string;
  };
  facts: { label: string; value: string }[];
};

export const featuredSponsor: SponsorFeature = {
  name: "Prince Pipes",
  slug: "prince-pipes",
  logo: {
    src: "/sponsors/prince-pipes.png",
    alt: "Prince Piping Systems logo",
    width: 573,
    height: 163,
  },
  eyebrow: "Featured campaign",
  title: "Prince Pipes on the Mumbai–Goa Vande Bharat.",
  route: "Mumbai–Goa Vande Bharat",
  format: "Seat-back headrest branding",
  image: {
    src: "/images/visuals/campaign-prince-pipes.jpg",
    alt: "Prince Pipes branded headrest covers on the blue seats of a Vande Bharat coach, with the aisle receding to the far end",
  },
  body: "Crossword Media placed Prince Pipes on the seat-back headrests of the Mumbai–Goa Vande Bharat. In this film a Marathi actors' team travels the route with the branding in frame behind them — sponsor visibility that stays with passengers for the length of the journey.",
  video: {
    src: "/videos/prince-pipes-vande-bharat.mp4",
    caption:
      "Film shared by Prince Pipes: a Marathi entertainment team on the Mumbai–Goa Vande Bharat, with Crossword Media's headrest branding behind them.",
  },
  facts: [
    { label: "Partner", value: "Prince Pipes" },
    { label: "Service", value: "Mumbai–Goa Vande Bharat" },
    { label: "Format", value: "Seat-back headrest branding" },
  ],
};

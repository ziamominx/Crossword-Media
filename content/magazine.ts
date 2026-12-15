/**
 * Track & Trend — Crossword Media's railway magazine.
 *
 * Artwork supplied by Crossword Media: the magazine logo (transparent PNG made
 * from the supplied mark) and the 4th edition banner. Copy describes only what
 * the supplied artwork and the site's contact line state.
 */
export const trackTrend = {
  name: "Track & Trend",
  logo: {
    src: "/brand/track-trend-logo.png",
    width: 192,
    height: 80,
    alt: "Track & Trend logo",
  },
  banner: {
    src: "/images/visuals/track-trend-edition.jpg",
    width: 1600,
    height: 242,
    alt: "Track & Trend 4th edition banner: an orange Vande Bharat train in snow, with the text '4th Edition Out Now — Oct '26 to Dec '26, Winter Edition'",
  },
  trains: ["Vande Bharat", "Shatabdi Express"],
  edition: "4th edition · Out now",
} as const;

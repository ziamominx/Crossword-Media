import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1428",
          deep: "#111D35",
          soft: "#18243D",
          line: "#22304C",
        },
        brand: {
          yellow: "#F5B900",
          gold: "#FFD24A",
        },
        ink: "#111827",
        mist: "#F3F5F8",
        muted: "#929BAA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "system-ui", "sans-serif"],
        logo: ["var(--font-logo)", "Poppins", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.9rem, 7.2vw, 6.5rem)", { lineHeight: "0.94", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.35rem, 5.2vw, 4.4rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.9rem, 3.6vw, 3rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 2.4vw, 2rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        shell: "1320px",
        prose: "68ch",
      },
      spacing: {
        section: "clamp(4.5rem, 9vw, 9rem)",
      },
      boxShadow: {
        card: "0 24px 60px -32px rgba(11, 20, 40, 0.45)",
        lift: "0 30px 70px -30px rgba(11, 20, 40, 0.55)",
        glow: "0 0 0 1px rgba(245, 185, 0, 0.35), 0 18px 50px -22px rgba(245, 185, 0, 0.35)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translate3d(0, 26px, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        "line-grow": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "slow-pan": {
          "0%": { transform: "scale(1.06) translate3d(0, 0, 0)" },
          "50%": { transform: "scale(1.12) translate3d(-1.2%, -1%, 0)" },
          "100%": { transform: "scale(1.06) translate3d(0, 0, 0)" },
        },
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "35%": { opacity: "1" },
          "100%": { transform: "translateY(22px)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "line-grow": "line-grow 1s cubic-bezier(0.22, 1, 0.36, 1) both",
        "slow-pan": "slow-pan 28s ease-in-out infinite",
        marquee: "marquee 42s linear infinite",
        "scroll-dot": "scroll-dot 2.1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

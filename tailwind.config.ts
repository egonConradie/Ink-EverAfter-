import type { Config } from "tailwindcss";

/**
 * Design tokens for Ink & Ever After.
 *
 * Every colour, type, spacing, radius, shadow and motion value the site uses
 * is declared here so the visual language stays consistent and is changed in
 * exactly one place (Spec §3.5, §3.6, §10.4).
 *
 * Palette note (Spec §3.5 / §12): the brand's Antique Gold (#C4A46B) does not
 * meet WCAG 2.2 AA as small text on the ivory background, so a darkened
 * `gold-ink` shade is provided for text while the brand gold is reserved for
 * decorative fills, rules and large display accents.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F5F0", // Primary background
        champagne: "#E8DCCB", // Secondary background / soft accents
        "champagne-deep": "#DECDB6", // Slightly deeper champagne for layered surfaces
        charcoal: "#2F2F2F", // Primary text / dark surfaces
        "charcoal-soft": "#4A4744", // Muted body text on light surfaces
        gold: "#C4A46B", // Brand Antique Gold — decorative / large only
        "gold-ink": "#8A6A32", // AA-safe gold for small text & links on ivory
        "gold-deep": "#6E5424", // Deepest gold for text on champagne
        cream: "#FBF9F5", // Near-white card surface, warmer than pure white
        "ivory-on-dark": "#F3EEE6", // Body text on charcoal surfaces
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Cormorant Garamond", "serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        script: ["var(--font-great-vibes)", "cursive"],
      },
      fontSize: {
        // A deliberate editorial type scale (Spec §9 typographic hierarchy).
        eyebrow: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.22em" }],
        "display-xl": ["clamp(2.75rem, 7vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 5vw, 3.75rem)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 3.5vw, 2.75rem)", { lineHeight: "1.12", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.4rem, 2.5vw, 2rem)", { lineHeight: "1.18" }],
      },
      spacing: {
        section: "clamp(4.5rem, 9vw, 8rem)", // Vertical rhythm between sections
        "section-sm": "clamp(3rem, 6vw, 5rem)",
      },
      maxWidth: {
        prose: "68ch",
        content: "1200px",
        narrow: "820px",
      },
      borderRadius: {
        card: "0.5rem",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(47,47,47,0.04), 0 8px 24px rgba(47,47,47,0.06)",
        lift: "0 2px 4px rgba(47,47,47,0.05), 0 18px 40px rgba(47,47,47,0.10)",
        stamp: "0 1px 0 rgba(110,84,36,0.25)",
      },
      transitionTimingFunction: {
        letter: "cubic-bezier(0.22, 1, 0.36, 1)", // Gentle, unhurried easing
      },
      transitionDuration: {
        reveal: "700ms",
      },
      keyframes: {
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "marquee-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-rise": "fade-rise 700ms cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 600ms ease both",
        marquee: "marquee-x 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

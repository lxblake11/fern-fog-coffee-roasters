import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F7F5F0",
        paper: "#EFEBE3",
        ink: "#1B1A17",
        graphite: "#56544D",
        roast: "#9C5A2E",
        rule: "rgba(27,26,23,0.12)",
        "obj-1": "#EDE9E1",
        "obj-2": "#EAE5DB",
        "obj-3": "#E6E1D6",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-newsreader)", "Georgia", "serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      fontSize: {
        mono: ["0.66rem", { lineHeight: "1.4", letterSpacing: "0.16em" }],
        "mono-tight": ["0.64rem", { lineHeight: "1.4", letterSpacing: "0.12em" }],
        "mono-foot": ["0.62rem", { lineHeight: "1.4", letterSpacing: "0.14em" }],
        notes: ["0.96rem", { lineHeight: "1.5" }],
        manifesto: ["1.3rem", { lineHeight: "2" }],
        "sec-head": ["1.6rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "so-head": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "story-head": ["2.2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "card-name": ["1.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "obj-name": ["0.82rem", { lineHeight: "1.15" }],
        price: ["1.2rem", { lineHeight: "1.2" }],
        "brand-mark": ["1.2rem", { lineHeight: "1" }],
        "foot-brand": ["1.4rem", { lineHeight: "1" }],
        sig: ["1.2rem", { lineHeight: "1.3" }],
      },
      spacing: {
        s2: "1.5rem",
        s3: "2rem",
        s4: "2.5rem",
        s5: "3rem",
        s7: "4rem",
        s9: "5rem",
        s12: "7rem",
        s16: "9rem",
      },
      maxWidth: {
        container: "1400px",
        manifesto: "1000px",
        story: "1100px",
        measure: "60ch",
      },
      letterSpacing: {
        "tight-1": "-0.01em",
        "wide-mono": "0.12em",
        "wide-mono-2": "0.16em",
      },
      transitionDuration: {
        "250": "250ms",
      },
    },
  },
  plugins: [],
};

export default config;

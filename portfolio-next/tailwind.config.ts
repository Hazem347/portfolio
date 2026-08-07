import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#07070F", // Base near-black
        surface: {
          DEFAULT: "#12101C", // Dark violet surface
          light: "#1A1530",
          glass: "rgba(18,16,28,0.6)",
        },
        accent: {
          blue: "#3B6EFF",
          "blue-light": "#4C7CFF",
          cyan: "#00E5FF",
          "cyan-light": "#39FFDD",
          amber: "#C9A15A", // The new warm gold/amber thread accent
        },
        text: {
          primary: "#F5F6FA",
          muted: "#9A9AB0",
          faint: "#5A5A7A",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        arabic: ["var(--font-vazirmatn)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-xl": ["clamp(3rem,8vw,6rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "hero-lg": ["clamp(2.5rem,6vw,4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "section": ["clamp(2rem,4vw,3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "card-title": ["clamp(1.125rem,2vw,1.375rem)", { lineHeight: "1.3" }],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      boxShadow: {
        "glass": "0 4px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

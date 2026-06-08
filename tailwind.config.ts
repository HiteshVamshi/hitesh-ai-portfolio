import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#080B12",
        card: "#111827",
        border: "#1E293B",
        foreground: "#F8FAFC",
        muted: "#94A3B8",
        accentBlue: "#38BDF8",
        accentPurple: "#A78BFA",
        accentGreen: "#22C55E"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 189, 248, 0.16)"
      },
      backgroundImage: {
        "grid-soft":
          "linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;

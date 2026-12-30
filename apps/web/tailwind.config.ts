import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // The brand orange is for fills, with navy text on top. White on it fails the WCAG contrast check.
        brand: { DEFAULT: "#ff7502", soft: "#fff4eb", line: "#ffd3ad" },
        // A darker orange of the same hue, readable as text and links on white.
        primary: "#b04600",
        secondary: "#0b1b33",
        accent: "#ff7502",
        ink: "#0b1b33",
        slate: { 900: "#0b1b33", 950: "#071226" }
      },
      boxShadow: {
        panel: "0 24px 48px -16px rgba(11, 27, 51, 0.22)",
        soft: "0 1px 2px rgba(11, 27, 51, 0.05)"
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: { floatIn: "floatIn 260ms ease-out" }
    }
  },
  plugins: []
};

export default config;

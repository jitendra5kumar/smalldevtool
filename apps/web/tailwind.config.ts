import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F766E",
        secondary: "#1D4ED8",
        accent: "#D97706",
        ink: "#0F172A",
        mist: "#DCE2D6"
      },
      boxShadow: {
        panel: "0 20px 48px rgba(15, 23, 42, 0.12)",
        soft: "0 10px 28px rgba(15, 23, 42, 0.1)"
      },
      borderRadius: {
        xl2: "1rem"
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(120deg, rgba(15, 118, 110, 0.2) 0%, rgba(29, 78, 216, 0.16) 52%, rgba(15, 23, 42, 0.1) 100%)",
        "mesh-light": "radial-gradient(circle at 0% 0%, rgba(15, 118, 110, 0.18) 0%, rgba(15, 118, 110, 0) 48%), radial-gradient(circle at 100% 20%, rgba(29, 78, 216, 0.12) 0%, rgba(29, 78, 216, 0) 45%), radial-gradient(circle at 50% 100%, rgba(217, 119, 6, 0.11) 0%, rgba(217, 119, 6, 0) 55%)"
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" }
        },
        gentlePulse: {
          "0%, 100%": { opacity: "0.65" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        floatIn: "floatIn 500ms ease-out",
        gentlePulse: "gentlePulse 4.2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;

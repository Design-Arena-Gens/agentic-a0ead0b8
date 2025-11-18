import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        sans: ["Inter", "sans-serif"]
      },
      colors: {
        midnight: "#05070d",
        obsidian: "#0b121f",
        aurum: "#f6d58f",
        "aurum-deep": "#d1b46f",
        "aurum-soft": "#fcead1"
      },
      boxShadow: {
        vault: "0 0 45px rgba(246, 213, 143, 0.25)"
      },
      backgroundImage: {
        vault: "radial-gradient(circle at top, rgba(40, 60, 90, 0.55), rgba(5, 7, 13, 0.95))"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 950: "#0a331a", 900: "#0f4222", 800: "#17502a", 700: "#1b5e2f", 600: "#247a3c", 500: "#2f9a4a" },
        gold: { 600: "#b8860b", 500: "#d9a521", 400: "#e8bd45", 300: "#f3d37a" },
        lime: { 300: "#c6f58a", 400: "#a8e660" },
        paper: "#f6f9f5", mist: "#eef3f1",
        ink: "#101512",
      },
      fontFamily: {
        display: ["'Bricolage Grotesque Variable'", "system-ui", "sans-serif"],
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
      },
      boxShadow: { card: "0 18px 40px -18px rgba(15,66,34,.35)" },
      keyframes: { marquee: { to: { transform: "translateX(-50%)" } } },
      animation: { marquee: "marquee 45s linear infinite" },
    },
  },
  plugins: [],
};
export default config;

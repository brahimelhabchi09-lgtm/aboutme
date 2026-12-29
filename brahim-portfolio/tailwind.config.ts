import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: "#040d18",
        ocean: "#071a2b",
        deep: "#0b2a41",
        tide: "#124a63",
        parchment: "#f0e0bb",
        parchmentDark: "#d8c193",
        ink: "#2a1a0d",
        gold: "#f2b632",
        sun: "#ffcf5c",
        crimson: "#d7263d",
        haki: "#e11d2e",
        foam: "#e8f6f7",
        sea: "#38bdf8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        pirate: ["var(--font-pirate)", "Georgia", "serif"],
        marine: ["var(--font-marine)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "spin-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
        "wave-pan": {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        "wind-streak": {
          "0%": { transform: "translate3d(-30vw, 0, 0)", opacity: "0" },
          "15%": { opacity: "0.9" },
          "100%": { transform: "translate3d(130vw, -6vh, 0)", opacity: "0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.75" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.06)" },
        },
        "scroll-dot": {
          "0%": { transform: "translateY(-120%)" },
          "100%": { transform: "translateY(320%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-200% 50%" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        "spin-slow": "spin-slow 26s linear infinite",
        "spin-reverse": "spin-reverse 34s linear infinite",
        float: "float 5s ease-in-out infinite",
        sway: "sway 6s ease-in-out infinite",
        twinkle: "twinkle 3.6s ease-in-out infinite",
        "wave-pan": "wave-pan 18s linear infinite",
        "wind-streak": "wind-streak 6s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.2, 0.6, 0.3, 1) infinite",
        "pulse-soft": "pulse-soft 4.5s ease-in-out infinite",
        "scroll-dot": "scroll-dot 1.9s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

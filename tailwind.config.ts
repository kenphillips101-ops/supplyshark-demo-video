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
        shark: {
          navy: "#0A1628",
          "navy-800": "#0F1F3D",
          "navy-700": "#152A52",
          "navy-600": "#1B3468",
          orange: "#F97316",
          "orange-600": "#EA6A0A",
          "orange-400": "#FB923C",
          steel: "#64748B",
          "steel-light": "#94A3B8",
          "steel-50": "#F8FAFC",
          "steel-100": "#F1F5F9",
          "steel-200": "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.08)",
        "card-hover": "0 8px 25px -4px rgba(0,0,0,0.12), 0 4px 6px -2px rgba(0,0,0,0.05)",
        "nav": "0 1px 0 0 rgba(255,255,255,0.06)",
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

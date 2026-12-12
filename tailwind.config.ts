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
        sage: {
          50: "#F4F8F5",
          100: "#E8F0EA",
          200: "#D1E2D5",
          300: "#A8C9B0",
          400: "#78AB85",
          500: "#528B62",
          600: "#3E6F4C",
          700: "#32583D",
        },
        ivory: {
          50: "#FFFFFF",
          100: "#FAF9F6",
          200: "#F3F1EB",
          300: "#E7E3D8",
        },
        slate: {
          800: "#1E293B",
          900: "#0F172A",
        },
        amber: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
        },
      },
      fontFamily: {
        sans: [
          "Segoe UI",
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        serif: ["Cambria", "Times New Roman", "Segoe UI", "serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(30, 41, 59, 0.05)",
        calm: "0 10px 30px -5px rgba(82, 139, 98, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;

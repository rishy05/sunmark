import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        page: "#f1f5f4",
        brand: {
          blue: "#3d5c78",
          "blue-soft": "#e8eef3",
          green: "#5f8f78",
          "green-soft": "#e6f0ea",
          gold: "#c4a574",
          "gold-soft": "#ebe3d4",
          slate: "#4a5a68",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(61, 92, 120, 0.06), 0 8px 24px rgba(61, 92, 120, 0.04)",
      },
    },
  },
  plugins: [],
};
export default config;

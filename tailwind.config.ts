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
        navy: {
          DEFAULT: "#1A3A6B",
          deep: "#0F2549",
          light: "#2A5494",
        },
        copper: {
          DEFAULT: "#D4862F",
          light: "#E8A856",
        },
        cream: {
          DEFAULT: "#FFF8F0",
          warm: "#FFF1E0",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

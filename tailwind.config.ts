import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      colors: {
        or: {
          DEFAULT: "#D4845A",
          dark: "#B86A40",
          light: "#F5EBE3",
          pale: "#FAF4EF",
        },
        tl: {
          DEFAULT: "#00C1D6",
          dark: "#0098AA",
          light: "#E0F8FB",
        },
        dk: {
          DEFAULT: "#1C1C1C",
          2: "#2A2A2A",
          3: "#3A3A3A",
        },
        neu: {
          DEFAULT: "#EDECE8",
          2: "#F6F5F2",
          3: "#D4D2CC",
        },
        body: "#3D3D3D",
        muted: "#7A7870",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
        "4xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;

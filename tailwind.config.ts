import type { Config } from "tailwindcss";

// Brand system (LOCKED — from the redesign brief)
//   Ivory  #F7F3EC  primary background
//   Ink    #1A1A2E  primary text / dark sections
//   Gold   #BF984A  single accent — buttons, highlights, dividers
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F3EC",
        ink: "#1A1A2E",
        gold: "#BF984A",
      },
      fontFamily: {
        // Poppins Bold/ExtraBold — headings, product names, big numbers
        heading: ["var(--font-poppins)", "sans-serif"],
        // Lora Italic — taglines, subtitles, editorial touches
        serif: ["var(--font-lora)", "serif"],
        sans: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  // This tells Tailwind to look EVERYWHERE for your classes
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}", 
  ],
  theme: {
    extend: {
      colors: {
        mantle: "#65FFB5",
        obsidian: "#020617",
      },
      fontFamily: {
        clash: ["var(--font-clash)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
export default config;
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
        ink: "#0A0A0F",
        paper: "#F5F3EE",
        accent: "#00C896",
        gold: "#C9A84C",
        muted: "#6B6B7B",
      },
    },
  },
  plugins: [],
};
export default config;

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
        twitter: {
          blue: "#1DA1F2",
          darkblue: "#1A91DA",
          black: "#14171A",
          darkgray: "#657786",
          lightgray: "#AAB8C2",
          extralightgray: "#E1E8ED",
          bg: "#F7F9FA",
        },
      },
    },
  },
  plugins: [],
};
export default config;

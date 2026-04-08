import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./calendar/**/*.{ts,tsx}",
    "./notes/**/*.{ts,tsx}",
    "./hero/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        mist: "#f3f4f6",
        sand: "#f7f3ec",
        ember: "#d97706",
        pine: "#0f766e",
        berry: "#9f1239"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(17, 24, 39, 0.08)"
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(17,24,39,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,24,39,0.05) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;

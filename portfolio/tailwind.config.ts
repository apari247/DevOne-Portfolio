import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f5f6f8",
          100: "#e9ebef",
          200: "#cdd2db",
          300: "#a3adbd",
          400: "#727e94",
          500: "#525d72",
          600: "#3f485b",
          700: "#333a49",
          800: "#20242e",
          900: "#14161d",
          950: "#0b0c11",
        },
        accent: {
          DEFAULT: "#4f7cff",
          light: "#7c9dff",
          dark: "#2f56cf",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "1180px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px -12px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;

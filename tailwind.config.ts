import type { Config } from "tailwindcss";
export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#047857", foreground: "#ffffff", dark: "#022c22" },
        secondary: { DEFAULT: "#1e293b", foreground: "#ffffff" },
        accent: { DEFAULT: "#D97706", foreground: "#ffffff", hover: "#b45309" },
        border: "#E2E8F0",
        background: "#F8FAFC",
        foreground: "#020617",
        muted: { DEFAULT: "#E2E8F0", foreground: "#475569" },
        ring: "#047857",
      },
      borderRadius: { lg: "0.75rem", xl: "1rem", "2xl": "1.25rem", "3xl": "1.75rem" },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "Atkinson Hyperlegible", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"],
        serif: ["Newsreader", "Georgia", "serif"],
      }
    }
  },
  plugins: []
} satisfies Config;

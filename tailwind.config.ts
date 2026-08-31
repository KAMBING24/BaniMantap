import type { Config } from "tailwindcss";
export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#047857", foreground: "#ffffff" },
        secondary: { DEFAULT: "#f59e0b", foreground: "#1c1917" },
        border: "#e7e5e4",
        background: "#fafaf9",
        foreground: "#18181b",
      },
      borderRadius: { lg: "0.75rem", xl: "1rem" },
      fontFamily: { sans: ["Inter", "Plus Jakarta Sans", "system-ui", "sans-serif"] }
    }
  },
  plugins: []
} satisfies Config;

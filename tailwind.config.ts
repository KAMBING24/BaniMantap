import type { Config } from "tailwindcss";
export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#047857", foreground: "#ffffff" },
        secondary: { DEFAULT: "#1e293b", foreground: "#ffffff" },
        accent: { DEFAULT: "#D97706", foreground: "#ffffff" },
        border: "#E2E8F0",
        background: "#F8FAFC",
        foreground: "#020617",
        muted: { DEFAULT: "#E2E8F0", foreground: "#475569" },
        ring: "#047857",
      },
      borderRadius: { lg: "0.75rem", xl: "1rem" },
      fontFamily: { sans: ["Atkinson Hyperlegible", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"] }
    }
  },
  plugins: []
} satisfies Config;

import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#f4f7f9",
        card: "#ffffff",
        ink: "#1b2733",
        muted: "#5b6b7a",
        line: "#e2e9ef",
        brand: {
          blue: "#0b6ba8",
          "blue-dark": "#075280",
          "blue-soft": "#e8f1f8",
          teal: "#1a9e8f",
          "teal-soft": "#e6f5f2",
          green: "#2e9e5b",
          "green-soft": "#e7f6ec",
          amber: "#c9851b",
          "amber-soft": "#fbf2e0",
          red: "#c0392b",
          "red-soft": "#fbeae8",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: [
          '"SFMono-Regular"',
          "Consolas",
          '"Liberation Mono"',
          "Menlo",
          "monospace",
        ],
      },
      borderRadius: {
        card: "14px",
      },
      boxShadow: {
        card:
          "0 1px 2px rgba(16,42,67,.06), 0 8px 24px rgba(16,42,67,.07)",
        "card-hover":
          "0 4px 10px rgba(11,107,168,.12), 0 12px 28px rgba(16,42,67,.10)",
      },
      backgroundImage: {
        hero:
          "linear-gradient(135deg, #075280, #0b6ba8 55%, #1a9e8f)",
      },
    },
  },
  plugins: [],
} satisfies Config;

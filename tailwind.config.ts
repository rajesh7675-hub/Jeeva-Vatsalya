import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#A22C2A",
          50: "#FCF3F2",
          100: "#F9E4E3",
          200: "#F3CAC7",
          300: "#E99F9B",
          400: "#DC6D68",
          500: "#A22C2A",
          600: "#8E2321",
          700: "#751B19",
          800: "#5E1715",
          900: "#491514",
          950: "#2B0B0A",
        },
        obsidian: {
          DEFAULT: "#21201E",
          50: "#F7F6F5",
          100: "#EFECE8",
          200: "#DFDAD3",
          300: "#C4BCB1",
          400: "#8F8576",
          500: "#5A5348",
          600: "#3D3831",
          700: "#2B2824",
          800: "#21201E",
          900: "#181716",
          950: "#0F0E0D",
        },
        warm: {
          porcelain: "#FAF8F5",
          cream: "#F4EFEA",
          sand: "#EAE3D9",
          stone: "#D5CCC0",
          warmgray: "#8C8276",
        },
        heal: {
          DEFAULT: "#2D6A4F",
          50: "#E8F5EE",
          100: "#D1EBE0",
          500: "#2D6A4F",
          600: "#1B4332",
        }
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "sans-serif",
        ],
        serif: [
          "Newsreader",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "SF Mono",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(33, 32, 30, 0.04), 0 1px 3px 0 rgba(33, 32, 30, 0.02)",
        card: "0 4px 16px -2px rgba(33, 32, 30, 0.06), 0 2px 6px -1px rgba(33, 32, 30, 0.03)",
        elevated: "0 12px 32px -4px rgba(33, 32, 30, 0.1), 0 4px 12px -2px rgba(33, 32, 30, 0.05)",
        modal: "0 24px 64px -12px rgba(33, 32, 30, 0.22), 0 8px 24px -4px rgba(33, 32, 30, 0.08)",
        glow: "0 0 20px -2px rgba(162, 44, 42, 0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-out forwards",
        "slide-up": "slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

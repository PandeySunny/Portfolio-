import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        border: "var(--border)",
        ink: "var(--text)",
        muted: "var(--muted)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          soft: "var(--accent-soft)",
        },
        success: "var(--success)",
      },
      fontFamily: {
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      fontSize: {
        "scale-12": ["0.75rem", { lineHeight: "1.4" }],
        "scale-14": ["0.875rem", { lineHeight: "1.5" }],
        "scale-16": ["1rem", { lineHeight: "1.6" }],
        "scale-18": ["1.125rem", { lineHeight: "1.6" }],
        "scale-24": ["1.5rem", { lineHeight: "1.3" }],
        "scale-36": ["2.25rem", { lineHeight: "1.15" }],
        "scale-56": ["3.5rem", { lineHeight: "1.06" }],
        "scale-88": ["5.5rem", { lineHeight: "0.98" }],
      },
      maxWidth: {
        container: "1200px",
        prose: "70ch",
      },
      borderRadius: {
        card: "12px",
        panel: "16px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;

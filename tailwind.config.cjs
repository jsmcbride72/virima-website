/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  safelist: ["icon-badge-sm", "icon-badge-md", "icon-badge-lg", "icon-badge-subtle", "icon-badge-emerald", "icon-badge-mono"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07111F",
          900: "#122033",
          700: "#24384C",
          500: "#3E5166",
          100: "#EEF2F6",
        },
        paper: "#F4F6F8",
        line: "#E2E8EF",
        pine: {
          DEFAULT: "#15803D",
          dark: "#116B34",
          soft: "#E8F8EE",
        },
        mint: "#10B981",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(7,17,31,0.04), 0 10px 28px rgba(7,17,31,0.05)",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        dash: {
          to: { strokeDashoffset: "-220" },
        },
      },
      animation: {
        rise: "rise 160ms ease-out",
        dash: "dash 20s linear infinite",
      },
    },
  },
  plugins: [],
};

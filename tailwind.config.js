/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel"', "serif"],
        serif: ['"Cormorant Garamond"', "ui-serif", "Georgia", "serif"],
        script: ['"Italiana"', '"Cormorant Garamond"', "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          950: "#0a0806",
          900: "#110d09",
          800: "#1c160e",
          700: "#2a2116",
          600: "#3b2f1f",
          500: "#55442c",
        },
        parchment: {
          50: "#fbf3dc",
          100: "#f4e6c2",
          200: "#ead6a9",
          300: "#d8bf8a",
          400: "#bfa36a",
          500: "#a1874e",
          600: "#806a3a",
        },
        gold: {
          300: "#e6c878",
          400: "#d4af5a",
          500: "#c79a4d",
          600: "#a17934",
          700: "#725325",
        },
        wine: {
          700: "#6a2429",
          800: "#4c1a1e",
        },
      },
      letterSpacing: {
        imperial: "0.22em",
        regal: "0.12em",
      },
      maxWidth: {
        folio: "720px",
        codex: "840px",
      },
      boxShadow: {
        vignette:
          "inset 0 0 180px 40px rgba(0,0,0,0.55), inset 0 0 60px 10px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};

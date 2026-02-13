/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,html}"],
  theme: {
    extend: {
      colors: {
        accent: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          500: "#d97706",
          600: "#b45309",
          700: "#92400e",
        },
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        soft: "0 14px 34px -26px rgba(15, 23, 42, 0.55)",
      },
      fontFamily: {
        sans: ["Segoe UI", "Tahoma", "Verdana", "sans-serif"],
      },
    },
  },
  plugins: [],
};
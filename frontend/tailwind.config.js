/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1020",
        panel: "#121a2b",
        line: "#253149",
        muted: "#8995aa",
        accent: "#8b7cf6",
        mint: "#37c9a5",
        coral: "#f17e83"
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        glow: "0 5px 18px #6b5bd12b"
      }
    }
  },
  plugins: []
};

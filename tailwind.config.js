/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom white shades
        "white-50": "rgba(255,255,255,0.5)",

        // Custom black shades
        "black-50": "rgba(0,0,0,0.5)",
        "black-100": "#1a1a1a",
        "black-200": "#111111",

        // Custom blue shades (since you used placeholder:text-blue-50 & bg-blue-100)
        "blue-50": "rgba(59,130,246,0.5)", // light transparent blue
        "blue-100": "#1e40af", // adjust if you want lighter/darker
      },
    },
  },
  plugins: [],
}

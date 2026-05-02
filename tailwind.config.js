/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#131921",
        accent: "#4F46E5",
        accentHover: "#4338CA",
        lightBg: "#F3F4F6",
      },
    },
  },
  plugins: [],
}
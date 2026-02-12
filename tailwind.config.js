/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'brand-orange': '#ff6b00',
        'brand-gray': '#1a1a1a',
      },
      fontFamily: {
        'display': ['"Rubik Dirt"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

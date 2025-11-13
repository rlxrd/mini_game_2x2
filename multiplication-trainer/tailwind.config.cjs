/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'yellow-bright': '#FFD700',
        'yellow-light': '#FFF8DC',
        'yellow-medium': '#FFE55C',
      },
    },
  },
  plugins: [],
}

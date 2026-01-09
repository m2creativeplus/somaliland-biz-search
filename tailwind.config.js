/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'somaliland-green': '#1B5E20',
        'somaliland-red': '#D32F2F',
      }
    },
  },
  plugins: [],
}

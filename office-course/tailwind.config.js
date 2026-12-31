/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#e4e8ec',
          200: '#d4d8dc',
          300: '#aab8c2',
          400: '#8899a6',
          500: '#5a6d80',
          600: '#4a5c6f',
          700: '#3a4d60',
          800: '#2a3e50',
          900: '#1a2f3f',
          950: '#0d1a25',
        }
      }
    }
  }
}

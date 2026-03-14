/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        norte: {
          beige: '#F5F0E8',
          beigeDark: '#E8E2D8',
          green: '#2D4A3E',
          greenLight: '#3D5A4C',
          gold: '#B8860B',
          goldLight: '#D4A84B',
          cream: '#FAF8F5',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

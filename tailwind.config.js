/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#C8A96A',
      },
      backgroundImage: {
        'luxury-gradient': 'radial-gradient(circle at top right,#C8A96A22,transparent 35%),radial-gradient(circle at bottom left,#ffffff10,transparent 30%)',
      },
    },
  },
  plugins: [],
}
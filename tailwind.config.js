/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'navy': '#1a3a52',
        'olive': '#4a5d23',
        'gold': '#d4af37',
      },
      fontFamily: {
        'sans': ['Poppins', 'Montserrat', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};

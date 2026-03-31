/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{php,html}"],
  theme: {
    extend: {
      fontFamily: {
        'aeonik': ['aeonik', 'Inter', 'sans-serif'],
        'serif': ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        'main': { 100: '#354C54', 200: '#283B42', 300: '#03141A' },
        'secondary': { 100: '#E0F7FF', 200: '#C9E5EE', 300: '#8CBDCD', 400: '#94E4FF', 500: '#007EA4' },
        'tertiary': { 100: '#FBF2EB', 200: '#FFE7D4' },
        'bw': { 100: '#FFFFFF', 200: '#F1F0F0', 300: '#DADADA' },
        'success': { 100: '#BDFFD6', 200: '#49CC7B', 300: '#007F35' },
        'warning': { 100: '#FFDEB5', 200: '#FF8C00', 300: '#CC7000' },
        'error': { 100: '#FFC6D6', 200: '#FF0149', 300: '#C10037' },
      },
    },
  },
  plugins: [],
}

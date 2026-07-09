/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        header: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Avenir LT Std"', 'Avenir', '"Avenir Next"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        sans: ['"Avenir LT Std"', 'Avenir', '"Avenir Next"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        dusty: {
          coral: '#d9927a',
          light: '#e8a88f',
          dark: '#c47a62',
          50: '#fdf6f3',
          100: '#f9e8e0',
          200: '#f3cfc0',
          300: '#e8a88f',
          400: '#d9927a',
          500: '#c47a62',
          600: '#b06850',
        },
        gold: { DEFAULT: '#c8a46a', light: '#d9b97a' },
        charcoal: { DEFAULT: '#4a4a4a', dark: '#2d2d2d', light: '#5a5a5a' },
        cream: { DEFAULT: '#faf6f3', dark: '#f5ede7' },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

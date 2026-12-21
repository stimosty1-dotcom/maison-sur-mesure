/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Jost', 'Helvetica Neue', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#1A1815',
          soft: '#3E3A34',
          muted: '#8C8578',
        },
        cream: {
          DEFAULT: '#F5F1EA',
          deep: '#EDE7DC',
          dark: '#E3DBCC',
        },
        gold: {
          soft: '#C9B48A',
          DEFAULT: '#A8905E',
          deep: '#8C7248',
        },
      },
    },
  },
  plugins: [],
};

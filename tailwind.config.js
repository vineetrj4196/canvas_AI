/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sidebar': '#0f1724', // deep dark
        'panel': '#2b2b2b',
        'muted': '#9ca3af',
        'accent': '#06b6d4',
      },
      spacing: {
        18: '4.5rem'
      }
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    "./index.html",
    "./style.css",
    // Add more paths if you have more HTML/JS files
  ],
  theme: {
    maxWidth: {
      '1920': '1920px',
    },
    width: {
      '1920': '1920px',
    },
    fontFamily: {
      sans: ['Figtree', ...defaultTheme.fontFamily.sans],
    },
  },
  plugins: [],
};

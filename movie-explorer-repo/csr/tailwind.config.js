/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101014",
        panel: "#17171d",
        accent: "#f5c518",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gue: {
          deep: "#0b3d2e",
          green: "#145c43",
          mist: "#ecf4ef"
        }
      }
    }
  },
  plugins: []
};

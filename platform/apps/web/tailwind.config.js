/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gue: {
          deep:    "#0b3d2e",
          green:   "#145c43",
          mist:    "#ecf4ef",
          // Group identity tokens
          red:     "#CC2020",
          navy:    "#1A2B5E",
          accent:  "#1A7A3C",
        }
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
      }
    }
  },
  plugins: []
};

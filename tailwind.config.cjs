module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff7ed",
          100: "#ffedd5",
          500: "#f28c28",
          600: "#ea7b14",
          700: "#c9660f",
        },
      },
      fontFamily: {
        body: ["Nunito", "Trebuchet MS", "sans-serif"],
        logo: ["Pacifico", "cursive"],
      },
      boxShadow: {
        card: "0 12px 25px rgba(2, 6, 23, 0.12)",
      },
    },
  },
  plugins: [],
};

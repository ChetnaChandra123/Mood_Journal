export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF8C42",     // orange
        secondary: "#FFD166",   // yellow
        glass: "rgba(255,255,255,0.15)",
      },
      backdropBlur: {
        glass: "16px",
      },
    },
  },
  plugins: [],
};

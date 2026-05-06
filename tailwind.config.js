/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1224",
        navy: "#101B3D",
        royal: "#1D4ED8",
        indigoSoft: "#EEF2FF",
        gold: "#D6A84F"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(29, 78, 216, 0.22)"
      }
    }
  },
  plugins: []
};

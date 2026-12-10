export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Bricolage Grotesque", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      colors: { paper: "#F6F3EC", ink: "#20231F", accent: "#AF3E20" },
    },
  },
  plugins: [],
};

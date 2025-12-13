/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "label-primary": "rgba(0, 0, 0, 1)",
        "label-inverted": "rgba(255, 255, 255, 1)",
        "label-secondary": "rgba(114, 114, 114, 1)",
        "label-tertiary": "rgba(154, 154, 154, 1)",
        "fill-primary": "rgba(248, 248, 248, 1)",
        "fill-secondary": "rgba(243, 243, 243, 1)",
        "fill-tertiary": "rgba(195, 195, 195, 1)",
        "fill-inverted": "rgba(40, 40, 40, 1)",
        "status-finished": "rgba(143, 249, 107, 1)",
        "status-watched": "rgba(242, 217, 91, 1)",
        separator: "rgba(0, 0, 0, 0.05)",
      },
      backgroundImage: {
        "fill-tips": "linear-gradient(180deg, #FEF9D3 0%, #FDF5B9 100%)",
        "fill-step": "linear-gradient(180deg, #0C98FF 0%, #62B8F8 100%)",
      },
      fontFamily: {
        garamond: ["Garamond", "EB Garamond", "serif"],
        inter: ["Inter", "sans-serif"],
      },
      fontSize: {
        "h1-regular": ["2.6rem", { lineHeight: "1.2" }],
        "h2-regular": ["1.1rem", { lineHeight: "1.4" }],
        "body-regular": ["1rem", { lineHeight: "1.4" }],
        "caption-regular": ["0.8rem", { lineHeight: "1.4" }],
      },
    },
  },
  plugins: [],
};

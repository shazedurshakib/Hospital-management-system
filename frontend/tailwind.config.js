/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#effcf9",
          100: "#c8f5ee",
          200: "#91ebdf",
          300: "#53d9ca",
          400: "#26bfb3",
          500: "#0da399",
          600: "#07827d",
          700: "#0a6865",
          800: "#0d5352",
          900: "#0f4544",
        },
      },
    },
  },
  plugins: [],
}
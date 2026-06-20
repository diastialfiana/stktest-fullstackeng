/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stk: {
          blue: '#103b9b',
          bg: '#f9fafb',
          gray: '#374151'
        }
      }
    },
  },
  plugins: [],
}

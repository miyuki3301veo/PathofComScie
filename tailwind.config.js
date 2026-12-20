/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- THIS LINE IS CRUCIAL
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#fce7f3',
          DEFAULT: '#db2777',
          dark: '#831843',
          darker: '#500724',
        }
      }
    },
  },
  plugins: [],
}
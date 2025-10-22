/** @type {import('tailwindcss').Config} */
export default {
   darkMode: 'selector', // Enable dark mode with class strategy
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Scan all your source files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

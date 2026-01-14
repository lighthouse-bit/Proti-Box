/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-background': '#F9FFF6',   // Light green-white
        'brand-text': '#223D30',         // Dark, desaturated green
        'brand-primary': '#5EAD61',      // Vibrant, hopeful green
        'brand-secondary': '#F2C46D',   // Warm, sunny yellow for buttons
      }
    },
  },
  plugins: [],
}
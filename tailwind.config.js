/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // === REPLACE THIS ===
        'brand-background': '#F4F9FF',   // Very light blue
        'brand-text': '#1A2A45',         // Dark slate blue
        'brand-primary': '#3B82F6',      // Vibrant blue
        'brand-secondary': '#2563EB',   // Darker blue for hover
        // ====================
      }
    },
  },
  plugins: [],
}
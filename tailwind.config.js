/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        // Main background and text colors for the dark theme
        'dark-bg-primary': '#1A1A2E', // Deep, dark background
        'dark-bg-secondary': '#16213E', // Slightly lighter dark for cards/containers
        'dark-text-light': '#E0E0E0',   // Light gray for main text on dark backgrounds
        'dark-text-lighter': '#F0F0F0', // Even lighter for headings/important text
        'dark-text-muted': '#888888',   // Muted gray for secondary text/labels

        // Accent colors (professional yet sassy)
        'accent-teal': '#00ADB5',     // Vibrant teal for primary actions/highlights
        'accent-pink': '#FF69B4',     // Sassy pink for highlights, active states
        'accent-purple': '#A633F0',   // Bold purple for unique elements
        'accent-green-positive': '#4CAF50', // Consistent green for success/positive
        'accent-red-negative': '#EF4444',   // Consistent red for errors/negative
      },
      // You can also extend spacing, fontSize, etc., here later if needed
    },
  },
  plugins: [],
}
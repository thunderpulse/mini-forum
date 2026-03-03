/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'midnight-bg': '#020617',
        'midnight-surface': '#111827',
        'midnight-accent-primary': '#22C55E',
        'midnight-accent-primary-alt': '#0EA5E9',
        'midnight-accent-secondary': '#F97316',
        'midnight-text': '#E5E7EB',
        'midnight-text-muted': '#6B7280',
        'midnight-border': '#1F2937',
      }
    },
  },
  plugins: [],
}
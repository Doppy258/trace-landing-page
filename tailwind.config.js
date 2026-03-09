/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8F9FA', // Clean white/gray
        surface: '#FFFFFF',
        primary: '#0F172A', // Slate 900
        accent: '#0066FF', // Vibrant electric blue
        accentHover: '#0052CC',
        muted: '#94A3B8',
        border: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
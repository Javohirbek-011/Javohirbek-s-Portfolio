/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: '#F8F8F6', alt: '#F1EFE8' },
        surface: '#ffffff',
        border: '#E0DDD8',
        accent: { DEFAULT: '#EF9F27', light: '#FAEEDA', dark: '#d88d1f', text: '#854F0B' },
        ink: { DEFAULT: '#2C2C2A', muted: '#888780', light: '#B5B2AB' },
      },
      fontFamily: {
        mono: ['"Courier New"', 'monospace'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin-slow 20s linear infinite',
        'spin-reverse': 'spin-reverse 15s linear infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      boxShadow: {
        'accent': '0 8px 32px rgba(239, 159, 39, 0.2)',
        'card': '0 4px 24px rgba(44, 44, 42, 0.06)',
        'card-hover': '0 20px 40px rgba(239, 159, 39, 0.12)',
      },
    },
  },
  plugins: [],
}

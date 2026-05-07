/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bebas Neue', 'cursive'],
        body: ['DM Mono', 'monospace'],
      },
      colors: {
        iron: {
          950: '#0a0a0a',
          900: '#111111',
          800: '#1a1a1a',
          700: '#242424',
          600: '#2e2e2e',
          500: '#3a3a3a',
          400: '#555555',
          300: '#888888',
          200: '#bbbbbb',
          100: '#e5e5e5',
        },
        acid: {
          DEFAULT: '#c8ff00',
          dark: '#a0cc00',
        },
        danger: '#ff3b3b',
        info: '#3b82f6',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'pulse-acid': 'pulseAcid 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseAcid: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(200, 255, 0, 0)' },
          '50%': { boxShadow: '0 0 0 6px rgba(200, 255, 0, 0.15)' },
        },
      },
    },
  },
  plugins: [],
}

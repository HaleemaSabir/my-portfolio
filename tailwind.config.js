/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ice: {
          100: '#F8F9FA',
          200: '#DDE3E8',
          300: '#C9CDD2',
          400: '#a3aab3',
          500: '#737780',
        },
        aubergine: {
          50: '#f7eef5',
          100: '#ecd6e9',
          200: '#d9aed4',
          300: '#b97fb3',
          400: '#8a4d86',
          500: '#5f2b5a',
          600: '#4a1a43',
          700: '#3A0F34',
          800: '#2e0c29',
          900: '#22091f',
          950: '#170614',
        },
        marigold: {
          100: '#fdf0cc',
          200: '#fbdd94',
          300: '#f6c845',
          400: '#EAAA00',
          500: '#d19a00',
          600: '#a87b00',
          700: '#7d5c00',
          800: '#5c4300',
          900: '#3f2e00',
        },
        muted: {
          DEFAULT: '#6a6e76',
          light: '#737780',
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        blink: 'blink 1.1s step-end infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

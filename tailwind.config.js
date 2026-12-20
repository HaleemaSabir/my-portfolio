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
          50: '#fafafb',
          100: '#f1f3f5',
          200: '#e8eaed',
          300: '#d5d9de',
          400: '#b4bac2',
          500: '#8f96a1',
        },
        aubergine: {
          50: '#f6f3f6',
          100: '#e9e2ea',
          200: '#d3c4d6',
          300: '#b09ab4',
          400: '#7d5f83',
          500: '#584060',
          600: '#412a49',
          700: '#321b35',
          800: '#29152c',
          900: '#1f0f22',
          950: '#150a17',
        },
        marigold: {
          100: '#fdeecb',
          200: '#fbdc99',
          300: '#f7ca67',
          400: '#f2b544',
          500: '#e6a02a',
          600: '#c67f1c',
          700: '#a2601a',
          800: '#7d4a1a',
          900: '#5f3a19',
        },
        muted: {
          DEFAULT: '#777780',
          light: '#9a9aa3',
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

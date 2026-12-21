/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060F1C',
          900: '#0B192C',
          800: '#10243E',
          700: '#19376D',
          600: '#21488C',
        },
        teal: {
          accent: '#00BFA6',
          bright: '#26DEC5',
          deep: '#009B86',
        },
        surface: {
          white: '#FFFFFF',
          light: '#F4F6F9',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'teal-glow': '0 0 40px -8px rgba(0, 191, 166, 0.35)',
        'navy-card': '0 20px 50px -20px rgba(11, 25, 44, 0.14)',
        'glass-dark': '0 20px 50px -24px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'blueprint-grid':
          'linear-gradient(to right, rgba(0,191,166,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,191,166,0.06) 1px, transparent 1px)',
        'blueprint-grid-lg':
          'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

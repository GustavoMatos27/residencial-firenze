/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        firenze: {
          terracotta: '#762809',
          bordeaux: '#5E1409',
          espresso: '#2B130A',
          forest: '#1E3226',
          gold: '#C27E35',
          champagne: '#FAEDC3',
          alabaster: '#FFF9ED',
          cream: '#F5F1E6',
          sand: '#EDDED1',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -18px rgba(43, 19, 10, 0.22)',
        gold: '0 12px 32px -10px rgba(194, 126, 53, 0.4)',
      },
    },
  },
  plugins: [],
};

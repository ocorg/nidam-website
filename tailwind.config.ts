import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:   ['var(--font-inter)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-cairo)', 'Arial', 'sans-serif'],
      },
      colors: {
        'brand-green':   '#09B43A',
        'brand-navy':    '#1B2D4F',
        'brand-surface': '#F0FBF3',
      },
      gridTemplateColumns: {
        hero:  '55% 45%',
        about: '60% 40%',
      },
    },
  },
  plugins: [],
};

export default config;
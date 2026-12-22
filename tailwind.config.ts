import type { Config } from 'tailwindcss';

// Brand colours are defined once as CSS variables in app/globals.css.
// Written as "R G B" channels so Tailwind opacity modifiers work (e.g. bg-nidam-green/10).
const brand = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-readex)', 'system-ui', 'sans-serif'],
        // Handwriting for the notebook scenes only (Latin / Arabic)
        hand: ['var(--font-hand)', 'var(--font-hand-ar)', 'cursive'],
      },
      colors: {
        nidam: {
          green:          brand('nidam-green'),
          'green-dark':   brand('nidam-green-dark'),
          'green-darker': brand('nidam-green-darker'),
          'green-soft':   brand('green-soft'),
          navy:           brand('nidam-navy'),
          'navy-deep':    brand('navy-deep'),
          'navy-ink':     brand('navy-ink'),
          surface:        brand('surface'),
          muted:          brand('ink-muted'),
          line:           brand('line'),
        },
      },
      borderRadius: {
        brand: '10px',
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

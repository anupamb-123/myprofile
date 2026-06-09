import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b0f12',
        surface: '#11161b',
        muted: '#9aa6b2',
        accent: '#7c5cff',
        accentSoft: 'rgba(124,92,255,0.18)',
        text: '#e6eef6',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(2,6,23,0.45)',
      },
      borderRadius: {
        xl2: '28px',
      },
    },
  },
  plugins: [animate],
} satisfies Config;

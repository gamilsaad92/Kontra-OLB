import type { Config } from 'tailwindcss';
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: { colors: { brand: { DEFAULT: '#8B0000' } } }
  },
  plugins: []
} satisfies Config;

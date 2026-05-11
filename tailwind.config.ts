import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        brand: {
          50: '#f3faf7',
          100: '#daf3e6',
          200: '#b6e5cc',
          300: '#82d3a9',
          400: '#4fbf7f',
          500: '#319564',
          600: '#26754e',
          700: '#1d583b',
          800: '#173f2d',
          900: '#122c23'
        }
      }
    },
  },
  plugins: [],
};

export default config;

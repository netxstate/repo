import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif']
      },
      colors: {
        forest: '#1f4733',
        meadow: '#4f9d69',
        clay: '#b78a58',
        stone: '#d9d9d6',
        sky: '#e7f3f0'
      }
    }
  },
  plugins: []
};

export default config;

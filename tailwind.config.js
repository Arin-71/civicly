/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#F1F5F9',
          100: '#E2E8F0',
          600: '#334155',
          700: '#1E293B',
          800: '#0F172A',
          900: '#090D16',
        },
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        card: '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.04)',
        elevated: '0 16px 40px -20px rgba(15, 23, 42, 0.22)',
        glow: '0 12px 30px -12px rgba(5, 150, 105, 0.38)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui'],
        display: ['Manrope', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: {
          DEFAULT: '#BE2B24',
          hover: '#D13B35',
          light: '#F9EAEA',
          50: '#FEF2F2',
          100: '#FDE8E8',
          500: '#BE2B24',
          600: '#A82520',
          700: '#8B1E19',
        },
        dark: '#1C1C1E',
        gray: {
          neutral: '#8E8E93',
          light: '#F5F5F7',
          border: '#E5E5EA',
          text: '#6B6B70',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'card': '0 2px 16px -2px rgba(28, 28, 30, 0.06)',
        'card-hover': '0 20px 40px -8px rgba(28, 28, 30, 0.12)',
        'cta': '0 8px 24px -4px rgba(190, 43, 36, 0.35)',
        'nav': '0 1px 0 0 rgba(0,0,0,0.06)',
        'float': '0 8px 32px -4px rgba(0,0,0,0.18)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
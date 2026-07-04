/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eef5ff',
          100: '#d9e9ff',
          200: '#bcd5ff',
          300: '#8eb9ff',
          400: '#5992ff',
          500: '#3370f5',
          600: '#1a50ea',
          700: '#1340d8',
          800: '#1636af',
          900: '#183289',
          950: '#141f54',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea6c0a',
        },
        dark: {
          900: '#090e1a',
          800: '#0f1729',
          700: '#161f3a',
          600: '#1e2a4a',
        },
      },
      fontFamily: {
        heading: ['"Sora"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #090e1a 0%, #141f54 50%, #090e1a 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
        'accent-gradient': 'linear-gradient(90deg, #3370f5, #f97316)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'glow-blue':   '0 0 30px rgba(51, 112, 245, 0.3)',
        'glow-orange': '0 0 30px rgba(249, 115, 22, 0.3)',
        'card':        '0 4px 24px rgba(0,0,0,0.3)',
        'card-hover':  '0 8px 40px rgba(51,112,245,0.2)',
      },
    },
  },
  plugins: [],
}

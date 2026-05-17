/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00D9FF',
          cyan: '#00F0FF',
          purple: '#D00DFF',
          pink: '#FF006E',
        },
      },
      boxShadow: {
        glow: '0 0 20px rgba(0, 217, 255, 0.5)',
        'glow-intense': '0 0 40px rgba(0, 217, 255, 0.8)',
      },
      animation: {
        glow: 'glow 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 217, 255, 0.8)' },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sonora: {
          bg: '#09090d',
          panel: '#111117',
          card: '#171720',
          hover: '#20202c',
          border: 'rgba(255, 255, 255, 0.08)',
          accent: '#8b5cf6',
          accentSoft: '#a78bfa',
          coral: '#fb7185',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

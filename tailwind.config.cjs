// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Montserrat', 'Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        dark: '#0f172a',
      },
      boxShadow: {
        glow: '0 0 25px rgba(250, 204, 21, 0.2)',
      },
      transitionProperty: {
        theme: 'background-color, color, border-color, fill, stroke',
      },
    },
  },
  plugins: [],
};

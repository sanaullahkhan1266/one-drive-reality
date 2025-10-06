/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#0a0a0a',
          light: '#1a1a1a',
        },
        accent: '#ffb703',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.08)',
        hard: '0 30px 60px rgba(0,0,0,0.2)'
      }
    },
  },
  plugins: [],
}

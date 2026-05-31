/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs",
    "./public/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: '#0d5ca4',
            light: '#00a2e8',
            dark: '#0a4982',
          },
          green: {
            DEFAULT: '#009e49',
            light: '#8dc63f',
            dark: '#007a38',
          },
          dark: '#0f172a',
          light: '#f8fafc',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 20px 40px -15px rgba(15, 23, 42, 0.08)',
        'premium-hover': '0 30px 60px -15px rgba(15, 23, 42, 0.15)',
        'glow-blue': '0 0 25px rgba(13, 92, 164, 0.15)',
        'glow-green': '0 0 25px rgba(0, 158, 73, 0.15)',
      }
    },
  },
  plugins: [],
}

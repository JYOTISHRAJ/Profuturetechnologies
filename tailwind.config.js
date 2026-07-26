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
            DEFAULT: '#0f2d59', // New Primary Navy Blue
            light: '#00a8ff',   // Logo circuit sky blue
            dark: '#0a1e3b',    // Dark Navy
          },
          green: {
            DEFAULT: '#ffb700', // New Secondary Golden-Yellow (mapped to green to retain existing code classes)
            light: '#ffd000',
            dark: '#cc9200',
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

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './*.html',
    './pages/**/*.html',
    './components/**/*.js',
    './js/**/*.js',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
    },
    extend: {
      colors: {
        brand: {
          primary: '#111827',
          accent: '#b91c1c',
          surface: '#f9fafb',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

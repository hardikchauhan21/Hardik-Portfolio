/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        soft: '#4b5563',
        line: '#d9dde3',
        // The highlighter from the Prior Authorization review page. Only for measured results.
        mark: '#ffde59',
        // Picture backgrounds, taken from the portrait.
        sea: '#2d5663',
        sunset: '#f0a661',
        night: '#0d1117',
      },
      fontFamily: { sans: ['"Hanken Grotesk Variable"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}

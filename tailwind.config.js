/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1b1626',
        soft: '#5a5366',
        line: '#d8d1de',
        paper: '#fbfafc',
        // The sunset of the first island. Buttons and measured results.
        mark: '#ffb27a',
        night: '#171320',
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Impact', '"Arial Narrow"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F6',
        grid: '#EDEAE3',
        coral: '#E8887A',
        gold: '#E6C36B',
        teal: '#6BA9A0',
        lilac: '#9E8FC2',
        outline: '#3A3A44',
        muted: '#8A8792',
      },
      fontFamily: {
        sans: ['Fredoka', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

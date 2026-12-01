/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ink: '#07110b', volt: '#d8ff3e', pine: '#0f2a1a', mist: '#eef3e8' }, fontFamily: { display: ['Anton', 'Impact', 'sans-serif'], body: ['Space Grotesk', 'sans-serif'] } } },
  plugins: []
}

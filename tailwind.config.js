/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      colors: {
        ink: '#12263a',
        mint: '#18a572',
        coral: '#d9503f',
        amber: '#f3b13f',
        cloud: '#f5f8fa',
      },
      boxShadow: {
        card: '0 12px 28px rgba(18, 38, 58, 0.08)',
      },
      keyframes: {
        floatIn: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        floatIn: 'floatIn 420ms ease-out forwards',
      },
    },
  },
  plugins: [],
}

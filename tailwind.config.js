/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/pages/**/*.{js,ts,jsx,tsx}', './src/components/**/*.{js,ts,jsx,tsx}', './src/lib/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Gizagoo brand palette — see docs/brand.md
      colors: {
        goo: {
          grape: '#2A0E4A',
          plum: '#5B4A73',
          cream: '#FFF6E6',
          tangerine: '#FF6A13',
          yolk: '#FFC93C',
          mint: '#2EC4A0',
          lilac: '#B9A4FF',
          bubble: '#FF8FC7',
        },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        // Hard "sticker" shadows — always grape, never blurred.
        goo: '0 6px 0 0 #2A0E4A',
        'goo-sm': '0 4px 0 0 #2A0E4A',
        'goo-lg': '8px 10px 0 0 #2A0E4A',
      },
      borderRadius: {
        blob: '2rem',
      },
      transitionTimingFunction: {
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0) scale(1, 1)' },
          '45%': { transform: 'translateY(-14px) scale(0.97, 1.04)' },
          '80%': { transform: 'translateY(2px) scale(1.05, 0.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(var(--r, 0deg))' },
          '50%': { transform: 'translateY(-10px) rotate(calc(var(--r, 0deg) + 6deg))' },
        },
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '96%': { transform: 'scaleY(0.1)' },
        },
      },
      animation: {
        bob: 'bob 3.2s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        float: 'float 5s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        blink: 'blink 5s infinite',
      },
    },
  },
  plugins: [],
}

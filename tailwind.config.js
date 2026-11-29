/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        royal: ['"Cinzel Decorative"', '"Cinzel"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sanskrit: ['"Rozha One"', '"Tiro Devanagari Sanskrit"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        gold: {
          100: '#FFF6D6',
          200: '#FFE599',
          300: '#F5D061',
          400: '#E5B842',
          500: '#D4AF37',
          600: '#B58922',
          700: '#8A6311',
          800: '#5C3F06',
        },
        maroon: {
          700: '#6E0D1C',
          800: '#4A0610',
          900: '#2E0309',
          950: '#180205',
        }
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        shimmerGold: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinReverseSlow: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        bellSway: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' },
        },
        diyaFlame: {
          '0%, 100%': { transform: 'scaleY(1) scaleX(1) rotate(-1deg)', opacity: '0.95' },
          '25%': { transform: 'scaleY(1.12) scaleX(0.92) rotate(2deg)', opacity: '1' },
          '50%': { transform: 'scaleY(0.95) scaleX(1.05) rotate(-2deg)', opacity: '0.9' },
          '75%': { transform: 'scaleY(1.08) scaleX(0.96) rotate(1deg)', opacity: '1' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1) translate3d(0px, 0px, 0px)' },
          '50%': { transform: 'scale(1.09) translate3d(-1.5%, -1.5%, 0px)' },
          '100%': { transform: 'scale(1) translate3d(0px, 0px, 0px)' },
        },
        goldSheenSweep: {
          '0%': { transform: 'translateX(-140%) skewX(-22deg)' },
          '35%, 100%': { transform: 'translateX(240%) skewX(-22deg)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'shimmer-gold': 'shimmerGold 6s linear infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'spin-slow': 'spinSlow 36s linear infinite',
        'spin-reverse-slow': 'spinReverseSlow 45s linear infinite',
        'bell-sway': 'bellSway 3.5s ease-in-out infinite',
        'diya-flame': 'diyaFlame 1.8s ease-in-out infinite',
        'ken-burns': 'kenBurns 16s ease-in-out infinite',
        'gold-sheen': 'goldSheenSweep 5.5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}

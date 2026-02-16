/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eff5ff',
          100: '#dce8ff',
          200: '#b8d0ff',
          500: '#316ef4',
          600: '#1f56d8',
          700: '#1b43b2',
        },
        ink: {
          900: '#0f172a',
          800: '#182138',
        },
        mint: {
          300: '#7bf1ce',
          400: '#46d9b1',
        },
        sunset: {
          300: '#ffb479',
          400: '#ff9566',
        },
      },
      boxShadow: {
        soft: '0 18px 45px -24px rgba(15, 23, 42, 0.35)',
        panel: '0 24px 70px -30px rgba(17, 27, 53, 0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        drift: {
          '0%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(18px)' },
          '100%': { transform: 'translateX(0px)' },
        },
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(49, 110, 244, 0.14)' },
          '50%': { boxShadow: '0 0 0 10px rgba(49, 110, 244, 0.02)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        drift: 'drift 12s ease-in-out infinite',
        riseIn: 'riseIn 0.8s ease-out both',
        shimmer: 'shimmer 6s linear infinite alternate',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
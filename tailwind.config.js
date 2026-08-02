/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mei: {
          bg: '#050505',
          card: '#0D0D0D',
          primary: '#7C3AED',
          secondary: '#8B5CF6',
          accent: '#A855F7',
          text: '#FFFFFF',
          muted: '#A1A1AA',
          border: 'rgba(255,255,255,.08)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      fontSize: {
        'hero': ['100px', { lineHeight: '1.2' }],
        'display': ['64px', { lineHeight: '1.2' }],
        'title': ['48px', { lineHeight: '1.3' }],
        'subtitle': ['32px', { lineHeight: '1.3' }],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { 'box-shadow': '0 0 20px rgba(124, 58, 237, 0.3)' },
          '50%': { 'box-shadow': '0 0 40px rgba(124, 58, 237, 0.6)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(124, 58, 237, 0.25)',
        'glow-lg': '0 0 40px rgba(124, 58, 237, 0.35)',
      }
    },
  },
  plugins: [],
}

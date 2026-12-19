/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F5F5F7',
        surface: '#FFFFFF',
        border: 'rgba(0,0,0,0.08)',
        text: '#1D1D1F',
        muted: '#6E6E73',
        accent: {
          DEFAULT: '#0F7B5F',
          hover: '#0B5F49',
          soft: '#E7F3EF',
        },
        warning: '#B45309',
        flag: '#B42318',
        lab: {
          background: '#0B0B0C',
          surface: 'rgba(28,28,30,0.72)',
          text: '#F5F5F7',
        },
        skill: {
          green: '#0F7B5F',
          ink: '#1D1D1F',
          ocean: '#0B4F6C',
          clay: '#8A4B2A',
          plum: '#4B2E5A',
        },
        glass: {
          light: 'rgba(255,255,255,0.65)',
          dark: 'rgba(28,28,30,0.72)',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'SF Pro Display', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', '-apple-system', 'SF Pro Display', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '12': '12px',
        '14': '14px',
        '16': '16px',
        '20': '20px',
        '28': '28px',
        '40': '40px',
      },
      spacing: {
        1: '4px',
        2: '8px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px',
        16: '64px',
      },
      maxWidth: {
        content: '1100px',
      },
      borderRadius: {
        button: '12px',
        card: '18px',
        skill: '22px',
        pill: '9999px',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(0,0,0,.04)',
        card: '0 10px 30px rgba(0,0,0,.08)',
      },
      transitionDuration: {
        200: '200ms',
        300: '300ms',
        400: '400ms',
      },
    },
  },
  plugins: [],
}

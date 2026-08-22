/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#12142B',
          soft: '#2A2D4A',
          faint: '#6B7089',
        },
        surface: {
          DEFAULT: '#F4F5FA',
          card: '#FFFFFF',
          sunk: '#EAEBF3',
        },
        dawn: {
          indigo: '#4640DE',
          indigoDark: '#332FA3',
          amber: '#FF9F5A',
          amberSoft: '#FFE7D2',
        },
        state: {
          good: '#1FAA6D',
          goodSoft: '#DFF6EA',
          bad: '#E15554',
          badSoft: '#FCE3E2',
          warn: '#E8A93B',
          warnSoft: '#FBF0DA',
          neutral: '#7C82A1',
          neutralSoft: '#EDEEF5',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,20,43,0.04), 0 8px 24px -12px rgba(18,20,43,0.12)',
        pop: '0 12px 32px -8px rgba(70,64,222,0.28)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      backgroundImage: {
        'dawn-arc': 'linear-gradient(90deg, #4640DE 0%, #7A6EF0 35%, #FFB27A 75%, #FF9F5A 100%)',
      },
    },
  },
  plugins: [],
}

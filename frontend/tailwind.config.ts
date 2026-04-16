import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50:  '#FDF5F7',
          100: '#FAE8EE',
          200: '#F2C9D7',
          300: '#E8A5BC',
          400: '#D97A9B',
          500: '#C4577B',
          600: '#A83D62',
          700: '#87304E',
          800: '#65263B',
          900: '#431928',
        },
        lavender: {
          50:  '#F5F0FB',
          100: '#EAE0F7',
          200: '#D3C0EF',
          300: '#B89DE4',
          400: '#9A76D6',
          500: '#7E52C4',
          600: '#6440A8',
          700: '#4E3287',
          800: '#3A2565',
          900: '#261843',
        },
        sage: {
          50:  '#EFF5F1',
          100: '#D9EDE0',
          200: '#B4DAC1',
          300: '#88C3A0',
          400: '#5FA87C',
          500: '#428A5F',
          600: '#326E4A',
          700: '#265538',
          800: '#1C3F29',
          900: '#122A1B',
        },
        cream: {
          50:  '#FDFAFC',
          100: '#FAF3F7',
          200: '#F4E4EE',
          300: '#EDD0E3',
          400: '#E2B5D4',
          500: '#D498C3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      backgroundImage: {
        'soft-gradient': 'linear-gradient(135deg, #FDF5F7 0%, #F5F0FB 50%, #EFF5F1 100%)',
        'hero-gradient': 'linear-gradient(135deg, #FAE8EE 0%, #EAE0F7 100%)',
      },
    },
  },
  plugins: [],
}
export default config

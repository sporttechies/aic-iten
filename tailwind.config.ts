import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: { nav: '1020px' },
      colors: {
        nav: '#0b3d4f',
        brand: '#d9363e',
        bg: 'var(--bg)',
        surf: 'var(--surf)',
        ink: 'var(--ink)',
        mut: 'var(--mut)',
        line: 'var(--line)',
      },
      fontFamily: {
        sans: ['"Josefin Sans"', '"Trebuchet MS"', '"Segoe UI"', 'Arial', 'sans-serif'],
      },
      backgroundImage: {
        hero: 'linear-gradient(rgba(6,22,30,.62), rgba(6,22,30,.82)), radial-gradient(ellipse at 20% 10%, #c8861f 0, transparent 45%), radial-gradient(ellipse at 85% 90%, #b3262d 0, transparent 50%)',
      },
    },
  },
  plugins: [],
}

export default config

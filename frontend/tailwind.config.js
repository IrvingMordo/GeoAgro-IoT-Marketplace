/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        canvas: '#F6F5F1',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#1A1F1C',
          muted: '#5C6B62',
          faint: '#8A9690',
        },
        brand: {
          DEFAULT: '#1B4332',
          light: '#2D6A4F',
          soft: '#40916C',
          mist: '#D8F3DC',
        },
        accent: {
          DEFAULT: '#BC6C25',
          light: '#DDA15E',
          wash: '#FEF3E8',
        },
        line: '#E6E4DE',
        danger: {
          DEFAULT: '#9B2226',
          wash: '#FDE8E8',
        },
      },
      boxShadow: {
        soft: '0 1px 3px rgba(26, 31, 28, 0.06), 0 8px 24px rgba(26, 31, 28, 0.04)',
        card: '0 2px 8px rgba(27, 67, 50, 0.08)',
        lift: '0 12px 40px rgba(27, 67, 50, 0.12)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(145deg, #1B4332 0%, #2D6A4F 50%, #40916C 100%)',
        'mesh': 'radial-gradient(circle at 20% 80%, rgba(216,243,220,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(188,108,37,0.1) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
};

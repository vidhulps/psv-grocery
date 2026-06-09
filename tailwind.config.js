/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        cream: '#fafaf7',
        sand: '#f5f0e8',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(34, 197, 94, 0.08)',
        card: '0 4px 24px rgba(0,0,0,0.06)',
        hover: '0 12px 40px rgba(34, 197, 94, 0.15)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.5rem',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #f0fdf4 0%, #fafaf7 50%, #fff7ed 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.9), rgba(240,253,244,0.6))',
      }
    },
  },
  plugins: [],
}

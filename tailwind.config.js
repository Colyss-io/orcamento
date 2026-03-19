/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"DM Sans"', 'sans-serif'],
        'mono': ['"DM Mono"', 'monospace'],
      },
      colors: {
        cream: {
          50: '#FEFCF8',
          100: '#FDF8EE',
          200: '#F9EED8',
        },
        ink: {
          900: '#1A1612',
          800: '#2D2620',
          700: '#3F362D',
          500: '#6B5E52',
          300: '#A89B91',
          100: '#D4CBC5',
        },
        copper: {
          600: '#B5541A',
          500: '#C96020',
          400: '#D97630',
          300: '#E8935A',
          100: '#F5D9C8',
        },
      },
      boxShadow: {
        'elegant': '0 4px 24px rgba(26, 22, 18, 0.08), 0 1px 4px rgba(26, 22, 18, 0.04)',
        'lift': '0 8px 40px rgba(26, 22, 18, 0.12), 0 2px 8px rgba(26, 22, 18, 0.06)',
        'deep': '0 20px 60px rgba(26, 22, 18, 0.16)',
      },
    },
  },
  plugins: [],
}

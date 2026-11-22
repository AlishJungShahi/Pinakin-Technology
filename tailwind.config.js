/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pinakin Brand Palette extracted from pinakin_logo_final.png
        pinakin: {
          50: '#fff9ed',
          100: '#fef1d6',
          200: '#fde0ab',
          300: '#fbc975',
          400: '#f7ac3c',
          500: '#f49909', // Main Pinakin Amber/Orange Gold
          600: '#d77904', // Rich active amber
          700: '#af5806', // Dark tone
          800: '#8c440c', // Warm charcoal tone
          900: '#73390d',
          950: '#421c03',
        },
        brand: {
          50: '#fff9ed',
          100: '#fef1d6',
          200: '#fde0ab',
          300: '#fbc975',
          400: '#f7ac3c',
          500: '#f49909',
          600: '#d77904',
          700: '#af5806',
          800: '#8c440c',
          900: '#73390d',
          950: '#421c03',
        },
        sidebar: {
          bg: '#0f172a',
          hover: '#1e293b',
          active: '#334155',
          text: '#94a3b8',
          textActive: '#ffffff',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

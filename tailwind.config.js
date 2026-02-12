/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4ebfb4', // Tiffany blue
          light: '#7ad0c7',
          dark: '#3b9e94',
        },
        secondary: {
          DEFAULT: '#f8f9fa',
          dark: '#e9ecef',
        },
        accent: {
          DEFAULT: '#6c757d',
          light: '#adb5bd',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'inner-sm': 'inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'hero-pattern': "url('/imagens/imagemCapa.JPG')",
      },
    },
  },
  plugins: [],
};
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'space': ['Space Grotesk', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#E6F3FF',
          500: '#1E90FF',
          600: '#1C7ED6',
          700: '#1971C2',
        },
        gradient: {
          start: '#7928CA',
          end: '#FF0080',
        },
        charcoal: '#1F1F1F',
        'off-white': '#FAFAFA',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1E90FF, #7928CA)',
        'gradient-accent': 'linear-gradient(135deg, #7928CA, #FF0080)',
        'gradient-hero': 'linear-gradient(135deg, #E6F3FF, #FAFAFA, #F3E8FF)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
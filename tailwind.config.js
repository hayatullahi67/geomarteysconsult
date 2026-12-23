/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#04132B',
          900: '#071F44',
          800: '#0B2F66',
        },
        brandblue: {
          700: '#0E4BC4',
          600: '#1A66E8',
          500: '#3B82F6',
        },
        brandgreen: {
          700: '#07804F',
          600: '#0D9E63',
          500: '#12B76A',
          300: '#6EE7B7',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(7,31,68,0.06)',
        card: '0 18px 45px -18px rgba(7,31,68,0.16)',
        deep: '0 30px 70px -25px rgba(4,19,43,0.35)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(115deg, #1A66E8 0%, #0D9E63 100%)',
        'dark-gradient': 'linear-gradient(135deg, #071F44 0%, #0A3560 55%, #064E3B 100%)',
      },
      keyframes: {
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tokens semánticos controlados por variables CSS ([data-theme] en src/index.css)
        'floyd-accent': 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        'floyd-accent-hover': 'rgb(var(--color-accent-hover-rgb) / <alpha-value>)',
        'floyd-accent-dark': 'rgb(var(--color-accent-dark-rgb) / <alpha-value>)',
        // Un negro no absoluto para suavizar (opcional, o usa black directo)
        'floyd-dark': '#050505',
      },
      dropShadow: {
        // Múltiples capas de sombra adaptables al tema activo
        'neon': [
          '0 0 5px rgb(var(--color-accent-rgb) / var(--glow-neon-1))',
          '0 0 20px rgb(var(--color-accent-rgb) / var(--glow-neon-2))',
          '0 0 40px rgb(var(--color-accent-rgb) / var(--glow-neon-3))',
        ],
      },
      fontFamily: {
        // Puedes importar una fuente tipo "Montserrat" o "Orbitron" en tu index.css
        sans: ['Inter', 'sans-serif'], 
      },
      animation: {
        'flicker': 'flicker 3s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': { opacity: '1' },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': { opacity: '0.4' },
        }
      }
    },
  },
  plugins: [],
}
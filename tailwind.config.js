// tailwind.config.js — Design System oficial de Martínez & Asoc. (Manual de Marca + WCAG AA/AAA)
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Marca principal (Petróleo Oscuro del manual — AAA sobre blanco y crema)
        primary: '#08565E',
        'primary-hover': '#06444B',
        'primary-light': '#E5EFF1',
        'on-primary': '#FFFFFF',
        'on-primary-light': '#08565E',

        // Secundario gráfico / bordes / íconos (Azul Grisáceo del manual)
        secondary: '#7794A2',
        'on-secondary': '#05282C',

        // Acento oficial del manual (Verde Salvia — siempre con texto oscuro o sobre fondo #053D43)
        accent: '#81BD96',
        'accent-hover': '#6DA982',
        'on-accent': '#08383D',
        'accent-bg': '#EAF5EE',

        // Superficies y fondos neutros (Crema cálido del manual + tarjetas blancas)
        'surface-canvas': '#F4F3EB',
        surface: '#FFFFFF',
        'surface-alt': '#EAE8DC',
        'dark-section': '#053D43',
        'on-dark-section': '#F4F3EB',

        // Tipografía de alto contraste (AA/AAA sobre #F4F3EB y #FFFFFF)
        'text-primary': '#162224',
        'text-secondary': '#435558',
        'text-muted': '#526468',

        // Bordes y divisores
        'border-subtle': '#D7DDD9',
        'border-focus': '#08565E',

        // Estados semánticos
        success: '#15803D',
        'success-bg': '#DCFCE7',
        'on-success-bg': '#14532D',
        warning: '#B45309',
        'warning-bg': '#FEF3C7',
        'on-warning-bg': '#78350F',
        error: '#B91C1C',
        'error-bg': '#FEE2E2',
        'on-error-bg': '#7F1D1D',
        whatsapp: '#166534',
        'whatsapp-hover': '#14532D',
      },
      fontFamily: {
        serif: ['"Lora"', 'Georgia', 'Cambria', 'serif'],
        sans: [
          '"Montserrat"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      borderRadius: {
        btn: '10px',
        card: '14px',
        panel: '16px',
      },
      boxShadow: {
        cta: '0 4px 14px rgba(8, 86, 94, 0.20)',
        'cta-hover': '0 8px 20px rgba(8, 86, 94, 0.26)',
        'card-hover': '0 12px 28px -8px rgba(8, 86, 94, 0.14)',
        drawer: '-16px 0 40px rgba(5, 61, 67, 0.20)',
        navbar: '0 4px 18px rgba(8, 86, 94, 0.08)',
      },
      transitionTimingFunction: {
        executive: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        150: '150ms',
        200: '200ms',
        250: '250ms',
      },
    },
  },
  plugins: [],
};

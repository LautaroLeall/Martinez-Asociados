// tailwind.config.js — Design System institucional de Martínez & Asociados (regla 60-30-10)
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Marca principal (30%)
        primary: '#0D5257',
        'primary-hover': '#083B3F',
        'primary-light': '#E6F0F1',
        'on-primary': '#FFFFFF',
        'on-primary-light': '#0D5257',
        secondary: '#5B9296',
        'on-secondary': '#002022',

        // Acento de conversión (10% — uso selectivo)
        'accent-gold': '#C59B47',
        'accent-gold-hover': '#B08635',
        'on-accent-gold': '#162224',

        // Superficies y fondos neutros (60%)
        'surface-canvas': '#F6F8F7',
        surface: '#FFFFFF',
        'surface-alt': '#EEF2F1',
        'dark-section': '#073539',
        'on-dark-section': '#F8FAFA',

        // Tipografía de alto contraste (AA/AAA)
        'text-primary': '#162224',
        'text-secondary': '#4D5E61',
        'text-muted': '#576061',

        // Bordes y divisores
        'border-subtle': '#DCE3E4',
        'border-focus': '#0D5257',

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
          '"Plus Jakarta Sans"',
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
        cta: '0 4px 14px rgba(13, 82, 87, 0.20)',
        'cta-hover': '0 8px 20px rgba(13, 82, 87, 0.26)',
        'card-hover': '0 12px 28px -8px rgba(13, 82, 87, 0.14)',
        drawer: '-16px 0 40px rgba(7, 53, 57, 0.18)',
        navbar: '0 4px 18px rgba(13, 82, 87, 0.08)',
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

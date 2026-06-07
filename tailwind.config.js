/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'evo': {
          'bg': {
            950: '#050508',
            900: '#0a0a0f',
            800: '#12121a',
            700: '#1a1a25',
            600: '#222230',
            500: '#2a2a3a',
          },
          'primary': {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#34d399',
            600: '#10b981',
            700: '#059669',
            800: '#047857',
            900: '#065f46',
          },
          'cyan': {
            400: '#22d3ee',
            500: '#06b6d4',
            600: '#0891b2',
          },
          'accent': {
            400: '#a78bfa',
            500: '#8b5cf6',
            600: '#7c3aed',
            700: '#6d28d9',
          },
          'reward': {
            400: '#fbbf24',
            500: '#f59e0b',
            600: '#d97706',
            700: '#b45309',
          },
          'text': {
            primary: '#f8fafc',
            secondary: '#cbd5e1',
            muted: '#64748b',
            disabled: '#475569',
          },
        },
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(52, 211, 153, 0.3)',
        'glow-cyan': '0 0 20px rgba(34, 211, 238, 0.3)',
        'glow-accent': '0 0 20px rgba(167, 139, 250, 0.3)',
        'glow-reward': '0 0 20px rgba(251, 191, 36, 0.3)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 8px 32px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'success-pop': 'success-pop 0.5s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.02)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'success-pop': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

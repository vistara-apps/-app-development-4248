/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 3%)',
        surface: 'hsl(240, 6%, 10%)',
        'surface-hover': 'hsl(240, 6%, 14%)',
        border: 'hsl(240, 5%, 20%)',
        text: 'hsl(0, 0%, 98%)',
        'text-muted': 'hsl(240, 5%, 64%)',
        primary: 'hsl(14, 90%, 53%)',
        'primary-hover': 'hsl(14, 90%, 45%)',
        accent: 'hsl(45, 93%, 58%)',
        hot: 'hsl(0, 84%, 60%)',
        warm: 'hsl(45, 93%, 58%)',
        cold: 'hsl(200, 80%, 60%)',
        success: 'hsl(142, 71%, 45%)',
        danger: 'hsl(0, 84%, 60%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(240, 10%, 3%, 0.4)',
        'card-hover': '0 8px 24px hsla(240, 10%, 3%, 0.5)',
        'input': 'inset 0 1px 3px hsla(240, 10%, 3%, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 hsla(0, 84%, 60%, 0.7)' },
          '50%': { boxShadow: '0 0 0 8px hsla(0, 84%, 60%, 0)' },
        },
      },
    },
  },
  plugins: [],
}
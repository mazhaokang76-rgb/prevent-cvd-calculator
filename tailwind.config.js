/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Swiss Design color palette
        primary: {
          100: '#E6F2FF',
          500: '#0066CC',
          700: '#004C99',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          300: '#D4D4D4',
          500: '#757575',
          700: '#4A4A4A',
          900: '#1A1A1A',
        },
        success: {
          500: '#16A34A',
        },
        warning: {
          500: '#EAB308',
        },
        danger: {
          500: '#DC2626',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px',
        xxxl: '64px',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#166534', // أخضر إسلامي جميل
          dark: '#0f4d2a',
          darker: '#0a3d21',
          light: '#22c55e',
          lighter: '#4ade80',
          lightest: '#86efac',
        },
        secondary: {
          DEFAULT: '#d4af37', // ذهبي إسلامي فاخر
          dark: '#b8941f',
          darker: '#9a7a1a',
          light: '#e5c158',
          lighter: '#f0d080',
          lightest: '#f5dea3',
        },
        accent: {
          DEFAULT: '#059669', // أخضر فاتح
          dark: '#047857',
          light: '#10b981',
        },
      },
      fontFamily: {
        heading: ['Cairo', 'Tajawal', 'Arial', 'sans-serif'],
        body: ['Cairo', 'Tajawal', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'base': ['1rem', { lineHeight: '1.7' }],
        'lg': ['1.125rem', { lineHeight: '1.7' }],
        'xl': ['1.25rem', { lineHeight: '1.7' }],
        '2xl': ['1.5rem', { lineHeight: '1.6' }],
        '3xl': ['1.875rem', { lineHeight: '1.5' }],
        '4xl': ['2.25rem', { lineHeight: '1.4' }],
        '5xl': ['3rem', { lineHeight: '1.3' }],
        '6xl': ['3.75rem', { lineHeight: '1.2' }],
      },
    },
  },
  plugins: [],
}


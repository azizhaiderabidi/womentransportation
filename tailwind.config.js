/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#542886",
        "primary-hover": "#43206b",
        "primary-light": "#764ba2",
        "primary-soft": "#eaddf5",
        "primary-bg": "#f3ebf9",
        "secondary": "#715a8c",
        "background-light": "#f7f6f8",
        "background-dark": "#19131f",
        "surface-light": "#ffffff",
        "surface-dark": "#2d2438",
        "text-main": "#141019",
        "text-light": "#141019",
        "text-dark": "#e8e6eb",
        "text-main-light": "#141019",
        "text-main-dark": "#f0eef2",
        "text-sub": "#715a8c",
        "text-secondary-light": "#715a8c",
        "text-secondary-dark": "#b0a2c0",
        "text-sec-light": "#715a8c",
        "text-sec-dark": "#bbaec9",
        "text-sub-light": "#715a8c",
        "text-sub-dark": "#b0a3c2",
      },
      fontFamily: {
        "display": ["Lexend", "Noto Sans", "sans-serif"],
        "body": ["Noto Sans", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "2xl": "2rem",
        "full": "9999px"
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(84, 40, 134, 0.15)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
        'inner-glow': 'inset 0 0 0 1px rgba(84, 40, 134, 0.1)',
        'card': '0 2px 12px -2px rgba(0, 0, 0, 0.05)',
        'up': '0 -4px 20px rgba(0,0,0,0.05)'
      }
    },
  },
  plugins: [],
}
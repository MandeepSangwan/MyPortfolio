/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brutalist: {
          yellow: "#FACC15",
          red: "#FF3333",
          blue: "#3333FF",
          green: "#33FF33",
          black: "#000000",
        }
      },
      boxShadow: {
        'brutalist': '8px 8px 0px 0px rgba(0,0,0,1)',
        'brutalist-sm': '4px 4px 0px 0px rgba(0,0,0,1)',
        'brutalist-hover': '12px 12px 0px 0px rgba(0,0,0,1)',
      },
      fontFamily: {
        heading: ['Archivo Black', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#0d0c0c',
        paper: '#f3f1ef',
        muted: '#a8a3a0',
        // The red of a wedding 囍
        joy: '#b5121b',
        'joy-bright': '#ff5a52',
      },
      fontFamily: {
        sans: ['Ysabeau Variable', 'Optima', 'Candara', 'sans-serif'],
      },
      fontSize: {
        giant: ['clamp(3.75rem, 12vw, 11rem)', { lineHeight: '0.88', letterSpacing: '-0.035em', fontWeight: '300' }],
        title: ['clamp(3rem, 7.5vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.03em', fontWeight: '300' }],
        name: ['clamp(1.9rem, 3vw, 2.75rem)', { lineHeight: '1.05', letterSpacing: '-0.015em', fontWeight: '300' }],
      },
      spacing: {
        edge: 'clamp(1.25rem, 4vw, 4rem)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#080b10',
        surface: '#0d1117',
        s2:      '#111820',
        s3:      '#162030',
        accent:  '#00d4ff',
        danger:  '#ff3d3d',
        gold:    '#f0c040',
        success: '#00e676',
        warning: '#ff9500',
        muted:   '#6b8099',
        dim:     '#3a4d5c',
      },
      fontFamily: {
        hud: ['Orbitron', 'monospace'],
        ui:  ['Rajdhani', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

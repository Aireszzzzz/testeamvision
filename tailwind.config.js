/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        ice: '#F5F7F8',
        graylight: '#DCE1E4',
        asphalt: '#3E4549',
        graphite: '#202629',
        blueDeep: '#163B59',
        blueMain: '#176A9A',
        blueLight: '#D7EBF5',
        hmyellow: '#F2C94C',
        hmgreen: '#3E8A65'
      },
      fontFamily: {
        heading: ['Sora', 'Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'DM Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Geist Mono', 'monospace']
      }
    }
  },
  plugins: []
};

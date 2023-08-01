/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        "sacramento": ['Sacramento', 'cursive'],
        "playfair": ['Playfair', 'serif']
      },
      colors: {
        "primaryPink": "#e6c1d2",
        // "darkPink": "#ba829c",
        "secondaryPink": "#f7d9d7",
        "lightPink": "#fae7e3",
        "primaryGreen": "#9bccd5",
        // "lightTeal": "#b7e3eb",
        // "darkGreen": "#6ba7b3",
        "secondaryGreen": "#c3deb6",
        "lightGreen": "#faf9f0",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

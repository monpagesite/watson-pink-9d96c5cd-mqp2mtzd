/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        Primary: '#D4735E',
        Secondary: '#8B9D83',
        Accent: '#C9654F',
        Background: '#FAF7F2',
        Surface: '#F0EBE3',
        Text: '#2D2416',
        'Text-muted': '#6B5D4F',
        Border: '#E5DFD4',
        White: '#FFFFFF',
        Success: '#7A9B76',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

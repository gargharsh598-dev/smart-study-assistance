/**************************************************
 Tailwind config
**************************************************/
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6c5ce7',
        secondary: '#00cec9',
        accent: '#fdcb6e',
        dark: '#2d3436',
      },
    },
  },
  plugins: [],
};

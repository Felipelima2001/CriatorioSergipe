export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7c3aed',
        surface: '#12101a',
        panel: '#171427',
        accent: '#a78bfa',
        subtle: '#757575'
      },
      boxShadow: {
        soft: '0 20px 50px rgba(124,58,237,0.18)'
      }
    }
  },
  plugins: []
};

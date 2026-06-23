module.exports = {
  darkMode: ['class', '.dark'],
  content: ['./src/**/*.{js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        surface: '#111014',
        surfaceSoft: '#18181f',
        accent: '#f8fafc',
        glow: '#7c3aed'
      },
      boxShadow: {
        glow: '0 40px 120px rgba(124, 58, 237, 0.18)',
        soft: '0 24px 80px rgba(15, 23, 42, 0.28)'
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top right, rgba(124, 58, 237, 0.24), transparent 32%), radial-gradient(circle at bottom left, rgba(56, 189, 248, 0.14), transparent 24%)'
      }
    }
  },
  plugins: []
}

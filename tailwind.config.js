module.exports = {
  darkMode: ['class', '.dark'],
  content: ['./src/**/*.{js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        surface: 'var(--color-surface)',
        surfaceSoft: 'var(--color-surface-soft)',
        card: 'var(--color-card)',
        accent: 'var(--color-accent)',
        accentSoft: 'var(--color-accent-soft)',
        foreground: 'var(--color-foreground)',
        muted: 'var(--color-muted)',
        mutedStrong: 'var(--color-muted-strong)',
        border: 'var(--color-border)',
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

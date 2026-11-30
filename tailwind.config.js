/**
 * Configuration Tailwind du portfolio (reprise de l'ancienne config du CDN).
 * Les fichiers listés dans `content` sont lus pour trouver les classes utilisées,
 * y compris celles écrites dans les fichiers JavaScript (fiches projets, univers, etc.).
 * Après toute modification de classes : npm run build:css
 */
module.exports = {
  content: [
    './index.html',
    './en.html',
    './404.html',
    './assets/js/**/*.js',
    './tools/build_en.py'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          page: '#EAECEF',
          card: '#FFFFFF',
          dark: '#111215',
          muted: '#5F6368',
          border: '#D8DCE2'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Bebas Neue"', 'Impact', 'sans-serif']
      }
    }
  }
};

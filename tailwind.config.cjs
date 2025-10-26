/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/scss/**/*.scss',
    './Views/**/*.cshtml',
    './src/js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--brand-500)',
        secondary: 'var(--brand-400)',
        'aquatic-blue': '#0ea5b7',
        'aquatic-teal': '#14b8a6',
        'aquatic-green': '#34d399'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio')
  ]
};

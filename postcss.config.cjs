module.exports = ({ env }) => ({
  map: env === 'development' ? { inline: false } : false,
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    ...(env === 'production' ? { cssnano: {} } : {})
  }
});

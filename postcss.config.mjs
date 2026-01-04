/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // Updated to the new package
    autoprefixer: {},
  },
};

export default config;
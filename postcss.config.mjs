/**
 * Inline each world's `@import` list into one stylesheet before Next.js bundles it. The ported site CSS
 * relies on its original file order; without this, files shared by the home and Horizon pages are moved
 * into a shared chunk that loads first in production and changes the cascade.
 */
const config = {
  plugins: {
    'postcss-import': {},
  },
};

export default config;

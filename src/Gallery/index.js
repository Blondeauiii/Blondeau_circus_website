/**
 * Toutes les images de la galerie (src/Gallery).
 * Webpack les inclut au build via require.context.
 */
const req = require.context('./', false, /\.(png|jpe?g|webp)$/);
const galleryImages = req
  .keys()
  .sort()
  .map((key) => ({ src: req(key), alt: key.replace(/^\.\//, '').replace(/\.[^.]+$/, '') }));

export default galleryImages;

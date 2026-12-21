/** Remote hosts configured in next.config.mjs `images.remotePatterns`. */
export function isOptimizableImage(src: string) {
  return !/^https?:\/\//i.test(src) || /^https:\/\/(images|plus)\.unsplash\.com\//.test(src);
}

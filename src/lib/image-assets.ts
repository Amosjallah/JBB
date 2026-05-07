/**
 * Pexels CDN URLs for Next/Image (`pexels-photo-{id}.jpeg` on images.pexels.com).
 */
export function pexels(photoId: number, width = 1400) {
  const q = `auto=compress&cs=tinysrgb&w=${width}`;
  return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?${q}`;
}

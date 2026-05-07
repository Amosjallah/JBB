/** Accessible labels — every image references the product name */
export function productImageAlt(
  productName: string,
  imageIndex: number,
  totalImages: number,
): string {
  if (totalImages <= 1) return productName;
  return `${productName} · photo ${imageIndex + 1}`;
}

/** Merchant portrait under public/assets/merchants/. */
export function getMerchantPortraitUrl(image: string): string {
  if (image.endsWith('.jpeg') || image.endsWith('.jpg') || image.endsWith('.png')) {
    return `/assets/merchants/${image}`
  }

  return `/assets/merchants/${image}.png`
}
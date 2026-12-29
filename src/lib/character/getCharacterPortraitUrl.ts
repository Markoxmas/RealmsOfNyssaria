/** Character portrait PNG under public/assets/characters/. */
export function getCharacterPortraitUrl(image: string): string {
  if (image.endsWith('.jpeg') || image.endsWith('.jpg') || image.endsWith('.png')) {
    return `/assets/characters/${image}`
  }

  return `/assets/characters/${image}.png`
}
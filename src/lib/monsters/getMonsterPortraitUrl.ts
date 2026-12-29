/** Monster battle portrait under public/assets/monsters/. */
export function getMonsterPortraitUrl(image: string): string {
  if (image.endsWith('.jpeg') || image.endsWith('.jpg') || image.endsWith('.png')) {
    return `/assets/monsters/${image}`
  }

  return `/assets/monsters/${image}.png`
}
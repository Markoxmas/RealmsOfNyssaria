export function getPetBuffAbilityIconUrl(iconBasename: string): string {
  if (
    iconBasename.endsWith('.png') ||
    iconBasename.endsWith('.jpeg') ||
    iconBasename.endsWith('.jpg')
  ) {
    return `/assets/pets/${iconBasename}`
  }

  return `/assets/pets/${iconBasename}.png`
}
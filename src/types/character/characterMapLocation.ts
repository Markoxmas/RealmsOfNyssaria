/** Character position on the world map: a map part and tile coordinates within that part. */
export type CharacterMapLocation = {
  partId: string
  row: number
  col: number
}
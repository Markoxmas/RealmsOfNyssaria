export type PetCollectDropEntry = {
  itemId: string
  /** Percent chance on each interval roll; all entries on one ability must sum to 100. */
  chance: number
}
export type MonsterItemDrop = {
  /** Item id from items.yaml. */
  id: string
  /** Chance to drop on each kill, in [0, 1]. */
  dropRate: number
}

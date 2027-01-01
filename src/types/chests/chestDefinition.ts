import type { ChestLootEntry } from '@/types/chests/chestLootEntry'

export type ChestDefinition = {
  /** Chest item id from the items pack (`type: chest`). */
  itemId: string
  /** Each group is one roll; exactly one outcome is picked per group from weighted drop rates. */
  rolls: readonly (readonly ChestLootEntry[])[]
}
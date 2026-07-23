import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

/** Loot granted when a completed battle task is claimed. */
export type BattleTaskDrops = {
  gold: number
  items: BattleItemDrop[]
}

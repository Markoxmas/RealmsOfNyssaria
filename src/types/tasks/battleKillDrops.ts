import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'

/** Loot rolled for a single defeated monster. */
export type BattleKillDrops = {
  gold: number
  items: BattleItemDrop[]
}

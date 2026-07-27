import type { BattleItemDrop } from '@/types/tasks/battleItemDrop'
import type { BattleKillDrops } from '@/types/tasks/battleKillDrops'

export function aggregateBattleItemDrops(kills: BattleKillDrops[]): BattleItemDrop[] {
  const amounts: Record<string, number> = {}

  for (const kill of kills) {
    for (const drop of kill.items) {
      amounts[drop.itemId] = (amounts[drop.itemId] ?? 0) + drop.amount
    }
  }

  return Object.entries(amounts).map(([itemId, amount]) => ({ itemId, amount }))
}

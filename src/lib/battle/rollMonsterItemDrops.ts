import { rollItemDrop } from '@/lib/battle/rollItemDrop'
import type { MonsterItemDrop } from '@/types/monsters/monsterItemDrop'

/**
 * Rolls each entry on a monster drop table once.
 * Returns a map of itemId -> amount dropped (only entries with amount > 0).
 */
export function rollMonsterItemDrops(args: {
  drops: MonsterItemDrop[]
  nextRandom: () => number
}): Record<string, number> {
  const amounts: Record<string, number> = {}

  for (const drop of args.drops) {
    if (
      rollItemDrop({
        dropRate: drop.dropRate,
        random: args.nextRandom(),
      })
    ) {
      amounts[drop.id] = (amounts[drop.id] ?? 0) + 1
    }
  }

  return amounts
}

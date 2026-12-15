import type { BattleEvent } from '@/types/battle/battleEvent'

export function countDefeatedMonstersAt(events: BattleEvent[], nowMs: number): number {
  const defeated = new Set<number>()

  for (const event of events) {
    if (event.at > nowMs) {
      break
    }

    if (event.monsterHp <= 0) {
      defeated.add(event.battleIndex)
    }
  }

  return defeated.size
}

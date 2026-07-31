import { isBossMonster, type BossMonster } from '@/lib/monsters/isBossMonster'
import type { Monster } from '@/types/monsters/monster'

export function resolveBoss(
  bossId: string | undefined,
  monstersById: Readonly<Record<string, Monster>>,
): BossMonster | undefined {
  if (!bossId) {
    return undefined
  }

  const monster = monstersById[bossId]
  if (!monster) {
    throw new Error(`Unknown boss monster id "${bossId}".`)
  }

  if (!isBossMonster(monster)) {
    throw new Error(
      `Monster "${bossId}" is referenced as a boss but has no respawn property.`,
    )
  }

  return monster
}

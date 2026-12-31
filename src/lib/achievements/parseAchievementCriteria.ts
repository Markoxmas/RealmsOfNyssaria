import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'
import type { Monster } from '@/types/monsters/monster'

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

export function parseAchievementCriteria(
  raw: unknown,
  monstersById: Readonly<Record<string, Monster>>,
  achievementId: string,
): AchievementCriteria {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error(`Achievement "${achievementId}" has invalid criteria.`)
  }

  const criteria = raw as Record<string, unknown>
  if (criteria.kind !== 'monsterKills') {
    throw new Error(`Achievement "${achievementId}" has unsupported criteria kind.`)
  }

  if (typeof criteria.monsterId !== 'string' || criteria.monsterId.length === 0) {
    throw new Error(`Achievement "${achievementId}" monsterKills requires monsterId.`)
  }

  if (!monstersById[criteria.monsterId]) {
    throw new Error(
      `Achievement "${achievementId}" references unknown monster "${criteria.monsterId}".`,
    )
  }

  if (!isPositiveInteger(criteria.target)) {
    throw new Error(`Achievement "${achievementId}" monsterKills requires positive integer target.`)
  }

  return {
    kind: 'monsterKills',
    monsterId: criteria.monsterId,
    target: criteria.target,
  }
}
import type { AchievementCriteria } from '@/types/achievements/achievementCriteria'
import type { Item } from '@/types/items/item'
import type { Monster } from '@/types/monsters/monster'

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

type ParseAchievementCriteriaOptions = {
  monstersById: Readonly<Record<string, Monster>>
  itemsById: Readonly<Record<string, Item>>
}

export function parseAchievementCriteria(
  raw: unknown,
  options: ParseAchievementCriteriaOptions,
  achievementId: string,
): AchievementCriteria {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error(`Achievement "${achievementId}" has invalid criteria.`)
  }

  const criteria = raw as Record<string, unknown>
  if (criteria.kind === 'monsterKills') {
    return parseMonsterKillsCriteria(criteria, options.monstersById, achievementId)
  }

  if (criteria.kind === 'itemsObtained') {
    return parseItemsObtainedCriteria(criteria, options.itemsById, achievementId)
  }

  throw new Error(`Achievement "${achievementId}" has unsupported criteria kind.`)
}

function parseMonsterKillsCriteria(
  criteria: Record<string, unknown>,
  monstersById: Readonly<Record<string, Monster>>,
  achievementId: string,
): AchievementCriteria {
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

function parseItemsObtainedCriteria(
  criteria: Record<string, unknown>,
  itemsById: Readonly<Record<string, Item>>,
  achievementId: string,
): AchievementCriteria {
  if (typeof criteria.itemId !== 'string' || criteria.itemId.length === 0) {
    throw new Error(`Achievement "${achievementId}" itemsObtained requires itemId.`)
  }

  if (!itemsById[criteria.itemId]) {
    throw new Error(`Achievement "${achievementId}" references unknown item "${criteria.itemId}".`)
  }

  if (!isPositiveInteger(criteria.target)) {
    throw new Error(`Achievement "${achievementId}" itemsObtained requires positive integer target.`)
  }

  return {
    kind: 'itemsObtained',
    itemId: criteria.itemId,
    target: criteria.target,
  }
}
import { parse } from 'yaml'
import { parseAchievementCriteria } from '@/lib/achievements/parseAchievementCriteria'
import { parseAchievementItemReward } from '@/lib/achievements/parseAchievementItemReward'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementsConfig } from '@/types/achievements/achievementsConfig'
import type { Item } from '@/types/items/item'
import type { Monster } from '@/types/monsters/monster'
import type { Mount } from '@/types/mounts/mount'
import type { Pet } from '@/types/pets/pet'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

type RawAchievementsConfig = {
  achievements?: unknown
}

type ParseAchievementsConfigOptions = {
  monstersById: Readonly<Record<string, Monster>>
  itemsById: Readonly<Record<string, Item>>
  professionsById: Readonly<Record<string, Profession>>
  questsById: Readonly<Record<string, Quest>>
  petsById: Readonly<Record<string, Pet>>
  mountsById: Readonly<Record<string, Mount>>
  mapPartIds: ReadonlySet<string>
}

function isAchievementBase(
  value: unknown,
): value is Omit<Achievement, 'criteria'> & { criteria: unknown } {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const achievement = value as Record<string, unknown>
  return (
    typeof achievement.id === 'string' &&
    achievement.id.length > 0 &&
    typeof achievement.name === 'string' &&
    achievement.name.length > 0 &&
    typeof achievement.description === 'string' &&
    achievement.description.length > 0 &&
    typeof achievement.category === 'string' &&
    achievement.category.length > 0 &&
    achievement.criteria !== undefined
  )
}

export function parseAchievementsConfig(
  yamlSource: string,
  options: ParseAchievementsConfigOptions,
): AchievementsConfig {
  const parsed = parse(yamlSource) as RawAchievementsConfig
  const rawAchievements = parsed.achievements

  if (!Array.isArray(rawAchievements)) {
    throw new Error('achievements.yaml must define an achievements array.')
  }

  const seenIds = new Set<string>()
  const achievements: Achievement[] = []

  for (const raw of rawAchievements) {
    if (!isAchievementBase(raw)) {
      throw new Error('Each achievement must have id, name, description, category, and criteria.')
    }

    if (seenIds.has(raw.id)) {
      throw new Error(`Duplicate achievement id "${raw.id}".`)
    }
    seenIds.add(raw.id)

    const criteria = parseAchievementCriteria(raw.criteria, options, raw.id)
    const rawRecord = raw as Record<string, unknown>
    const rewardItem =
      rawRecord.rewardItem === undefined
        ? undefined
        : parseAchievementItemReward(rawRecord.rewardItem, raw.id, options.itemsById)

    achievements.push({
      id: raw.id,
      name: raw.name,
      description: raw.description,
      category: raw.category,
      criteria,
      rewardItem,
    })
  }

  return { achievements }
}
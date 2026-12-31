import achievementsYaml from '../yaml/achievements.yaml?raw'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { parseAchievementsConfig } from '@/lib/achievements/parseAchievementsConfig'
import type { Achievement } from '@/types/achievements/achievement'

export const defaultAchievementsConfig = parseAchievementsConfig(achievementsYaml, {
  monstersById: defaultMonstersById,
  itemsById: defaultItemsById,
})

export const defaultAchievementsById: Record<string, Achievement> = Object.fromEntries(
  defaultAchievementsConfig.achievements.map((achievement) => [achievement.id, achievement]),
)
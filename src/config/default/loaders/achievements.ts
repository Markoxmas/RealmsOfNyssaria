import achievementsYaml from '../yaml/achievements.yaml?raw'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { parseAchievementsConfig } from '@/lib/achievements/parseAchievementsConfig'
import type { Achievement } from '@/types/achievements/achievement'

export const defaultAchievementsConfig = parseAchievementsConfig(achievementsYaml, {
  monstersById: defaultMonstersById,
})

export const defaultAchievementsById: Record<string, Achievement> = Object.fromEntries(
  defaultAchievementsConfig.achievements.map((achievement) => [achievement.id, achievement]),
)
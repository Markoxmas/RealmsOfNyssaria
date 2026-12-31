import achievementsYaml from '../yaml/achievements.yaml?raw'
import { defaultMapConfig } from '@/config/default/loaders/map'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { defaultMountsById } from '@/config/default/loaders/mounts'
import { defaultPetsById } from '@/config/default/loaders/pets'
import { defaultProfessionsById } from '@/config/default/loaders/professions'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { parseAchievementsConfig } from '@/lib/achievements/parseAchievementsConfig'
import type { Achievement } from '@/types/achievements/achievement'

const defaultMapPartIds = new Set(defaultMapConfig.parts.map((part) => part.id))

export const defaultAchievementsConfig = parseAchievementsConfig(achievementsYaml, {
  monstersById: defaultMonstersById,
  itemsById: defaultItemsById,
  professionsById: defaultProfessionsById,
  questsById: defaultQuestsById,
  petsById: defaultPetsById,
  mountsById: defaultMountsById,
  mapPartIds: defaultMapPartIds,
})

export const defaultAchievementsById: Record<string, Achievement> = Object.fromEntries(
  defaultAchievementsConfig.achievements.map((achievement) => [achievement.id, achievement]),
)
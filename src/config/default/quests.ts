import questsYaml from './quests.yaml?raw'
import { defaultCraftsById } from '@/config/default/crafting'
import { defaultItemsById } from '@/config/default/items'
import { defaultMonstersById } from '@/config/default/monsters'
import { parseQuestsConfig } from '@/lib/quests/parseQuestsConfig'
import type { Quest } from '@/types/quests/quest'

export const defaultQuestsConfig = parseQuestsConfig(questsYaml, {
  itemsById: defaultItemsById,
  monstersById: defaultMonstersById,
  craftsById: defaultCraftsById,
})

export const defaultQuestsById: Record<string, Quest> = Object.fromEntries(
  defaultQuestsConfig.quests.map((quest) => [quest.id, quest]),
)

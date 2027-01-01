import questsYaml from '../yaml/quests.yaml?raw'
import { defaultCraftsById } from '@/config/default/loaders/crafting'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { defaultKnownReputationIds } from '@/config/default/loaders/reputationIds'
import { parseQuestsConfig } from '@/lib/quests/parseQuestsConfig'
import type { Quest } from '@/types/quests/quest'

export const defaultQuestsConfig = parseQuestsConfig(questsYaml, {
  itemsById: defaultItemsById,
  monstersById: defaultMonstersById,
  craftsById: defaultCraftsById,
  knownReputationIds: defaultKnownReputationIds,
})

export const defaultQuestsById: Record<string, Quest> = Object.fromEntries(
  defaultQuestsConfig.quests.map((quest) => [quest.id, quest]),
)

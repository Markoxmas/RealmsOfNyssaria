import classesYaml from '@/config/default/yaml/classes.yaml?raw'
import craftingYaml from './yaml/crafting.yaml?raw'
import monstersYaml from './yaml/monsters.yaml?raw'
import professionsYaml from './yaml/professions.yaml?raw'
import questsYaml from './yaml/quests.yaml?raw'
import consumableItemsYaml from '@/config/default/yaml/items/consumables.yaml?raw'
import enchantmentItemsYaml from '@/config/default/yaml/items/enchantments.yaml?raw'
import gemItemsYaml from '@/config/default/yaml/items/gems.yaml?raw'
import equipmentYaml from '@/config/default/yaml/items/equipment.yaml?raw'
import professionItemsYaml from './yaml/items/profession-items.yaml?raw'
import questItemsYaml from './yaml/items/quest-items.yaml?raw'
import chestItemsYaml from './yaml/items/chest-items.yaml?raw'
import chestsYaml from './yaml/chests.yaml?raw'
import { defaultCurrenciesById } from '@/config/default/loaders/currency'
import { parseClassesConfig } from '@/lib/character/parseClassesConfig'
import { mergeItemsConfig } from '@/lib/items/mergeItemsConfig'
import { parseConsumableItemsConfig } from '@/lib/items/parseConsumableItemsConfig'
import { parseEnchantmentItemsConfig } from '@/lib/items/parseEnchantmentItemsConfig'
import { parseEquipmentItemsConfig } from '@/lib/items/parseEquipmentItemsConfig'
import { parseGemItemsConfig } from '@/lib/items/parseGemItemsConfig'
import { parseProfessionItemsConfig } from '@/lib/items/parseProfessionItemsConfig'
import { parseQuestItemsConfig } from '@/lib/items/parseQuestItemsConfig'
import { parseChestItemsConfig } from '@/lib/items/parseChestItemsConfig'
import { assertChestItemsHaveLootTables } from '@/lib/chests/assertChestItemsHaveLootTables'
import { parseChestsConfig } from '@/lib/chests/parseChestsConfig'
import type { ChestDefinition } from '@/types/chests/chestDefinition'
import { defaultKnownReputationIds } from '@/config/default/loaders/reputationIds'
import { parseMonstersConfig } from '@/lib/monsters/parseMonstersConfig'
import { parseQuestsConfig } from '@/lib/quests/parseQuestsConfig'
import { parseCraftsConfig } from '@/lib/professions/parseCraftsConfig'
import { parseProfessionsConfig } from '@/lib/professions/parseProfessionsConfig'
import type { Craft } from '@/types/professions/craft'
import type { Profession } from '@/types/professions/profession'
import type { Item } from '@/types/items/item'
import type { Monster } from '@/types/monsters/monster'
import type { Quest } from '@/types/quests/quest'

/** Builds test item, craft, and profession loaders from `test/config/yaml/`. */
export function buildTestConfigLoaders() {
  const defaultClassesConfig = parseClassesConfig(classesYaml)
  const knownClassIds = new Set(defaultClassesConfig.classes.map((gameClass) => gameClass.id))

  const defaultItemsConfig = mergeItemsConfig([
    parseProfessionItemsConfig(professionItemsYaml, {
      knownReputationIds: defaultKnownReputationIds,
    }),
    parseQuestItemsConfig(questItemsYaml),
    parseEquipmentItemsConfig(equipmentYaml, { knownClassIds }),
    parseGemItemsConfig(gemItemsYaml),
    parseEnchantmentItemsConfig(enchantmentItemsYaml),
    parseConsumableItemsConfig(consumableItemsYaml),
    parseChestItemsConfig(chestItemsYaml),
  ])

  const defaultItemsById: Record<string, Item> = Object.fromEntries(
    defaultItemsConfig.items.map((item) => [item.id, item]),
  )

  const defaultCraftsConfig = parseCraftsConfig(craftingYaml, {
    itemsById: defaultItemsById,
    knownReputationIds: defaultKnownReputationIds,
  })
  const defaultCraftsById: Record<string, Craft> = Object.fromEntries(
    defaultCraftsConfig.crafts.map((craft) => [craft.id, craft]),
  )

  const defaultProfessionsConfig = parseProfessionsConfig(professionsYaml, {
    itemsById: defaultItemsById,
    craftsById: defaultCraftsById,
  })
  const defaultProfessionsById: Record<string, Profession> = Object.fromEntries(
    defaultProfessionsConfig.professions.map((profession) => [profession.id, profession]),
  )

  const defaultMonstersConfig = parseMonstersConfig(monstersYaml, {
    knownItemIds: new Set(defaultItemsConfig.items.map((item) => item.id)),
    knownSkillIds: new Set(['crushing-blow']),
    knownReputationIds: defaultKnownReputationIds,
  })
  const defaultMonstersById: Record<string, Monster> = Object.fromEntries(
    defaultMonstersConfig.monsters.map((monster) => [monster.id, monster]),
  )

  const defaultQuestsConfig = parseQuestsConfig(questsYaml, {
    itemsById: defaultItemsById,
    monstersById: defaultMonstersById,
    craftsById: defaultCraftsById,
    knownReputationIds: defaultKnownReputationIds,
  })
  const defaultQuestsById: Record<string, Quest> = Object.fromEntries(
    defaultQuestsConfig.quests.map((quest) => [quest.id, quest]),
  )

  const defaultChestsConfig = parseChestsConfig(chestsYaml, {
    itemsById: defaultItemsById,
    currenciesById: defaultCurrenciesById,
  })
  const defaultChestsByItemId: Record<string, ChestDefinition> = Object.fromEntries(
    defaultChestsConfig.chests.map((chest) => [chest.itemId, chest]),
  )
  assertChestItemsHaveLootTables(defaultItemsById, defaultChestsByItemId)

  return {
    defaultItemsConfig,
    defaultItemsById,
    defaultCraftsConfig,
    defaultCraftsById,
    defaultProfessionsConfig,
    defaultProfessionsById,
    defaultMonstersConfig,
    defaultMonstersById,
    defaultQuestsConfig,
    defaultQuestsById,
    defaultChestsConfig,
    defaultChestsByItemId,
  }
}

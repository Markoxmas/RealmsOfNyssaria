import craftingYaml from './yaml/crafting.yaml?raw'
import professionsYaml from './yaml/professions.yaml?raw'
import equipmentYaml from './yaml/items/equipment.yaml?raw'
import professionItemsYaml from './yaml/items/profession-items.yaml?raw'
import questItemsYaml from './yaml/items/quest-items.yaml?raw'
import { mergeItemsConfig } from '@/lib/items/mergeItemsConfig'
import { parseEquipmentItemsConfig } from '@/lib/items/parseEquipmentItemsConfig'
import { parseProfessionItemsConfig } from '@/lib/items/parseProfessionItemsConfig'
import { parseQuestItemsConfig } from '@/lib/items/parseQuestItemsConfig'
import { parseCraftsConfig } from '@/lib/professions/parseCraftsConfig'
import { parseProfessionsConfig } from '@/lib/professions/parseProfessionsConfig'
import type { Craft } from '@/types/professions/craft'
import type { Profession } from '@/types/professions/profession'
import type { Item } from '@/types/items/item'

/** Builds test item, craft, and profession loaders from `test/config/yaml/`. */
export function buildTestConfigLoaders() {
  const defaultItemsConfig = mergeItemsConfig([
    parseProfessionItemsConfig(professionItemsYaml),
    parseQuestItemsConfig(questItemsYaml),
    parseEquipmentItemsConfig(equipmentYaml),
  ])

  const defaultItemsById: Record<string, Item> = Object.fromEntries(
    defaultItemsConfig.items.map((item) => [item.id, item]),
  )

  const defaultCraftsConfig = parseCraftsConfig(craftingYaml, defaultItemsById)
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

  return {
    defaultItemsConfig,
    defaultItemsById,
    defaultCraftsConfig,
    defaultCraftsById,
    defaultProfessionsConfig,
    defaultProfessionsById,
  }
}

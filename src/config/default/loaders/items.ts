import { defaultCharacterClassIds } from '@/config/default/loaders/classes'
import consumableItemsYaml from '../yaml/items/consumables.yaml?raw'
import enchantmentItemsYaml from '../yaml/items/enchantments.yaml?raw'
import equipmentYaml from '../yaml/items/equipment.yaml?raw'
import gemItemsYaml from '../yaml/items/gems.yaml?raw'
import professionItemsYaml from '../yaml/items/profession-items.yaml?raw'
import questItemsYaml from '../yaml/items/quest-items.yaml?raw'
import chestItemsYaml from '../yaml/items/chest-items.yaml?raw'
import { mergeItemsConfig } from '@/lib/items/mergeItemsConfig'
import { parseConsumableItemsConfig } from '@/lib/items/parseConsumableItemsConfig'
import { parseEnchantmentItemsConfig } from '@/lib/items/parseEnchantmentItemsConfig'
import { parseEquipmentItemsConfig } from '@/lib/items/parseEquipmentItemsConfig'
import { parseGemItemsConfig } from '@/lib/items/parseGemItemsConfig'
import { defaultKnownReputationIds } from '@/config/default/loaders/reputationIds'
import { parseProfessionItemsConfig } from '@/lib/items/parseProfessionItemsConfig'
import { parseQuestItemsConfig } from '@/lib/items/parseQuestItemsConfig'
import { parseChestItemsConfig } from '@/lib/items/parseChestItemsConfig'
import type { Item } from '@/types/items/item'

export const defaultItemsConfig = mergeItemsConfig([
  parseProfessionItemsConfig(professionItemsYaml, {
    knownReputationIds: defaultKnownReputationIds,
  }),
  parseQuestItemsConfig(questItemsYaml),
  parseEquipmentItemsConfig(equipmentYaml, { knownClassIds: defaultCharacterClassIds }),
  parseGemItemsConfig(gemItemsYaml),
  parseEnchantmentItemsConfig(enchantmentItemsYaml),
  parseConsumableItemsConfig(consumableItemsYaml),
  parseChestItemsConfig(chestItemsYaml),
])

export const defaultItemsById: Record<string, Item> = Object.fromEntries(
  defaultItemsConfig.items.map((item) => [item.id, item]),
)

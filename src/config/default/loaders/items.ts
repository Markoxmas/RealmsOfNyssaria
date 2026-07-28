import equipmentYaml from '../yaml/items/equipment.yaml?raw'
import professionItemsYaml from '../yaml/items/profession-items.yaml?raw'
import questItemsYaml from '../yaml/items/quest-items.yaml?raw'
import { mergeItemsConfig } from '@/lib/items/mergeItemsConfig'
import { parseEquipmentItemsConfig } from '@/lib/items/parseEquipmentItemsConfig'
import { parseProfessionItemsConfig } from '@/lib/items/parseProfessionItemsConfig'
import { parseQuestItemsConfig } from '@/lib/items/parseQuestItemsConfig'
import type { Item } from '@/types/items/item'

export const defaultItemsConfig = mergeItemsConfig([
  parseProfessionItemsConfig(professionItemsYaml),
  parseQuestItemsConfig(questItemsYaml),
  parseEquipmentItemsConfig(equipmentYaml),
])

export const defaultItemsById: Record<string, Item> = Object.fromEntries(
  defaultItemsConfig.items.map((item) => [item.id, item]),
)

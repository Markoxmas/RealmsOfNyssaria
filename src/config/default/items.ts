import itemsYaml from './items.yaml?raw'
import { parseItemsConfig } from '@/lib/items/parseItemsConfig'
import type { Item } from '@/types/items/item'

export const defaultItemsConfig = parseItemsConfig(itemsYaml)

export const defaultItemsById: Record<string, Item> = Object.fromEntries(
  defaultItemsConfig.items.map((item) => [item.id, item]),
)

import shopsYaml from '../yaml/shops.yaml?raw'
import { defaultItemsById, defaultItemsConfig } from '@/config/default/loaders/items'
import { parseShopsConfig } from '@/lib/shops/parseShopsConfig'
import type { Shop } from '@/types/shops/shop'

export const defaultShopsConfig = parseShopsConfig(shopsYaml, {
  knownItemIds: new Set(defaultItemsConfig.items.map((item) => item.id)),
  itemsById: defaultItemsById,
})

export const defaultShopsById: Record<string, Shop> = Object.fromEntries(
  defaultShopsConfig.shops.map((shop) => [shop.id, shop]),
)

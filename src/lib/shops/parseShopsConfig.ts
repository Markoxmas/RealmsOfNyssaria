import { parse } from 'yaml'
import { getItemMaxStack } from '@/lib/inventory/getItemMaxStack'
import { parseShop } from '@/lib/shops/parseShop'
import type { Item } from '@/types/items/item'
import type { Shop } from '@/types/shops/shop'
import type { ShopsConfig } from '@/types/shops/shopsConfig'

type RawShopsConfig = {
  shops?: unknown
}

export function parseShopsConfig(
  yamlText: string,
  options?: {
    knownItemIds?: ReadonlySet<string>
    itemsById?: Record<string, Item>
  },
): ShopsConfig {
  const raw = parse(yamlText) as RawShopsConfig

  if (!Array.isArray(raw.shops)) {
    throw new Error('Shops config "shops" must be an array.')
  }

  const shops: Shop[] = []
  for (let index = 0; index < raw.shops.length; index += 1) {
    const shop = parseShop(raw.shops[index])
    if (!shop) {
      throw new Error(`Shops config entry at index ${index} is invalid.`)
    }

    for (const slot of shop.slots) {
      for (const offer of slot) {
        if (options?.knownItemIds && !options.knownItemIds.has(offer.itemId)) {
          throw new Error(
            `Shop "${shop.id}" references unknown item id "${offer.itemId}".`,
          )
        }

        const item = options?.itemsById?.[offer.itemId]
        if (options?.itemsById && !item) {
          throw new Error(
            `Shop "${shop.id}" references unknown item id "${offer.itemId}".`,
          )
        }
        if (item) {
          const maxStack = getItemMaxStack(item)
          if (maxStack === 1 && offer.amount !== 1) {
            throw new Error(
              `Shop "${shop.id}" offer "${offer.itemId}" is unstackable and must use amount 1.`,
            )
          }
          if (offer.amount > maxStack) {
            throw new Error(
              `Shop "${shop.id}" offer "${offer.itemId}" amount exceeds max stack ${maxStack}.`,
            )
          }
        }
      }
    }

    shops.push(shop)
  }

  const ids = shops.map((shop) => shop.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Shops config shop ids must be unique.')
  }

  return { shops }
}

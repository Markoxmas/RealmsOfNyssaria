import { parse } from 'yaml'
import { parseShop } from '@/lib/shops/parseShop'
import type { Shop } from '@/types/shops/shop'
import type { ShopsConfig } from '@/types/shops/shopsConfig'

type RawShopsConfig = {
  shops?: unknown
}

export function parseShopsConfig(
  yamlText: string,
  options?: { knownItemIds?: ReadonlySet<string> },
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

    if (options?.knownItemIds) {
      for (const slot of shop.slots) {
        for (const offer of slot) {
          if (!options.knownItemIds.has(offer.itemId)) {
            throw new Error(
              `Shop "${shop.id}" references unknown item id "${offer.itemId}".`,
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

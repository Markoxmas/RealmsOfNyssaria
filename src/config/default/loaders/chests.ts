import chestsYaml from '../yaml/chests.yaml?raw'
import { defaultCurrenciesById } from '@/config/default/loaders/currency'
import { defaultItemsById } from '@/config/default/loaders/items'
import { assertChestItemsHaveLootTables } from '@/lib/chests/assertChestItemsHaveLootTables'
import { parseChestsConfig } from '@/lib/chests/parseChestsConfig'
import type { ChestDefinition } from '@/types/chests/chestDefinition'

export const defaultChestsConfig = parseChestsConfig(chestsYaml, {
  itemsById: defaultItemsById,
  currenciesById: defaultCurrenciesById,
})

export const defaultChestsByItemId: Record<string, ChestDefinition> = Object.fromEntries(
  defaultChestsConfig.chests.map((chest) => [chest.itemId, chest]),
)

assertChestItemsHaveLootTables(defaultItemsById, defaultChestsByItemId)
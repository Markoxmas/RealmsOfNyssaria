import monstersYaml from '../yaml/monsters.yaml?raw'
import { defaultItemsConfig } from '@/config/default/loaders/items'
import { parseMonstersConfig } from '@/lib/monsters/parseMonstersConfig'
import type { Monster } from '@/types/monsters/monster'

export const defaultMonstersConfig = parseMonstersConfig(monstersYaml, {
  knownItemIds: new Set(defaultItemsConfig.items.map((item) => item.id)),
})

export const defaultMonstersById: Record<string, Monster> = Object.fromEntries(
  defaultMonstersConfig.monsters.map((monster) => [monster.id, monster]),
)

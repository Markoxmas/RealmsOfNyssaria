import monstersYaml from './monsters.yaml?raw'
import { parseMonstersConfig } from '@/lib/monsters/parseMonstersConfig'
import type { Monster } from '@/types/monsters/monster'

export const defaultMonstersConfig = parseMonstersConfig(monstersYaml)

export const defaultMonstersById: Record<string, Monster> = Object.fromEntries(
  defaultMonstersConfig.monsters.map((monster) => [monster.id, monster]),
)

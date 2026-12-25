import monstersYaml from '../yaml/monsters.yaml?raw'
import { defaultItemsConfig } from '@/config/default/loaders/items'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'
import { parseMonstersConfig } from '@/lib/monsters/parseMonstersConfig'
import type { Monster } from '@/types/monsters/monster'

export const defaultMonstersConfig = parseMonstersConfig(monstersYaml, {
  knownItemIds: new Set(defaultItemsConfig.items.map((item) => item.id)),
  knownSkillIds: new Set(defaultSkillsConfig.skills.map((skill) => skill.id)),
})

export const defaultMonstersById: Record<string, Monster> = Object.fromEntries(
  defaultMonstersConfig.monsters.map((monster) => [monster.id, monster]),
)

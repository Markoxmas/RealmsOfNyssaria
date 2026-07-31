import dungeonsYaml from '../yaml/dungeons.yaml?raw'
import { defaultMonstersConfig } from '@/config/default/loaders/monsters'
import { parseDungeonsConfig } from '@/lib/dungeons/parseDungeonsConfig'
import type { Dungeon } from '@/types/dungeons/dungeon'

export const defaultDungeonsConfig = parseDungeonsConfig(dungeonsYaml, {
  knownMonsterIds: new Set(defaultMonstersConfig.monsters.map((monster) => monster.id)),
})

export const defaultDungeonsById: Record<string, Dungeon> = Object.fromEntries(
  defaultDungeonsConfig.dungeons.map((dungeon) => [dungeon.id, dungeon]),
)

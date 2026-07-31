import { parse } from 'yaml'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { DungeonsConfig } from '@/types/dungeons/dungeonsConfig'

type RawDungeonsConfig = {
  dungeons?: unknown
}

function isDungeon(value: unknown): value is Dungeon {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const dungeon = value as Record<string, unknown>

  return (
    typeof dungeon.id === 'string' &&
    dungeon.id.length > 0 &&
    typeof dungeon.name === 'string' &&
    dungeon.name.length > 0 &&
    Array.isArray(dungeon.monsters) &&
    dungeon.monsters.length > 0 &&
    dungeon.monsters.every(
      (monsterId) => typeof monsterId === 'string' && monsterId.length > 0,
    )
  )
}

export function parseDungeonsConfig(
  yamlText: string,
  options?: { knownMonsterIds?: ReadonlySet<string> },
): DungeonsConfig {
  const raw = parse(yamlText) as RawDungeonsConfig

  if (!Array.isArray(raw.dungeons) || !raw.dungeons.every(isDungeon)) {
    throw new Error('Dungeons config "dungeons" must be an array of dungeons.')
  }

  const ids = raw.dungeons.map((dungeon) => dungeon.id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('Dungeon ids must be unique.')
  }

  if (options?.knownMonsterIds) {
    for (const dungeon of raw.dungeons) {
      for (const monsterId of dungeon.monsters) {
        if (!options.knownMonsterIds.has(monsterId)) {
          throw new Error(
            `Dungeon "${dungeon.id}" references unknown monster id "${monsterId}".`,
          )
        }
      }
    }
  }

  return {
    dungeons: raw.dungeons,
  }
}

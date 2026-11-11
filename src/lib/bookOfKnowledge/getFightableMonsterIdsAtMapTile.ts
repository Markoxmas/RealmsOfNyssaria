import type { Dungeon } from '@/types/dungeons/dungeon'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

/** Monster ids that can be fought at a map place (field, boss, dungeon roster). */
export function getFightableMonsterIdsAtMapTile(
  tile: MapTilePlacement,
  dungeonsById: Record<string, Dungeon>,
): string[] {
  const ids = [...(tile.monsterBattle ?? [])]

  if (tile.boss) {
    ids.push(tile.boss)
  }

  for (const dungeonId of tile.dungeons ?? []) {
    const dungeon = dungeonsById[dungeonId]
    if (dungeon) {
      ids.push(...dungeon.monsters)
    }
  }

  return [...new Set(ids)]
}

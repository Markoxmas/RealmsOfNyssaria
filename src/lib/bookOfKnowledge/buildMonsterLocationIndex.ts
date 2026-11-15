import type { MonsterMapLocation } from '@/types/bookOfKnowledge/monsterKnowledge'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'

type BuildMonsterLocationIndexArgs = {
  mapConfig: MapConfig
  tilesByPartId: Record<string, MapTilePlacement[]>
  dungeonsById: Record<string, Dungeon>
}

function locationKey(location: MonsterMapLocation): string {
  return [
    location.regionId,
    location.row,
    location.col,
    location.kind,
    location.dungeonName ?? '',
  ].join(':')
}

export function buildMonsterLocationIndex(
  args: BuildMonsterLocationIndexArgs,
): Record<string, MonsterMapLocation[]> {
  const index: Record<string, MonsterMapLocation[]> = {}
  const seenKeys: Record<string, Set<string>> = {}

  function add(monsterId: string, location: MonsterMapLocation) {
    if (!index[monsterId]) {
      index[monsterId] = []
      seenKeys[monsterId] = new Set()
    }

    const key = locationKey(location)
    if (seenKeys[monsterId].has(key)) {
      return
    }

    seenKeys[monsterId].add(key)
    index[monsterId].push(location)
  }

  for (const part of args.mapConfig.parts) {
    const tiles = args.tilesByPartId[part.id] ?? []

    for (const tile of tiles) {
      if (!tile.place) {
        continue
      }

      const base = {
        regionId: part.id,
        regionName: part.name,
        placeName: tile.place,
        partId: part.id,
        row: tile.row,
        col: tile.col,
      }

      for (const monsterId of tile.monsterBattle ?? []) {
        add(monsterId, { ...base, kind: 'battle' })
      }

      if (tile.boss) {
        add(tile.boss, { ...base, kind: 'boss' })
      }

      for (const dungeonId of tile.dungeons ?? []) {
        const dungeon = args.dungeonsById[dungeonId]
        if (!dungeon) {
          continue
        }

        for (const monsterId of dungeon.monsters) {
          add(monsterId, {
            ...base,
            kind: 'dungeon',
            dungeonName: dungeon.name,
          })
        }
      }
    }
  }

  for (const monsterId of Object.keys(index)) {
    index[monsterId].sort((a, b) => {
      const byRegion = a.regionName.localeCompare(b.regionName)
      if (byRegion !== 0) {
        return byRegion
      }

      return a.placeName.localeCompare(b.placeName)
    })
  }

  return index
}

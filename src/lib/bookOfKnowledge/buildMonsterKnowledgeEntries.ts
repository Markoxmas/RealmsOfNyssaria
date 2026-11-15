import { buildMonsterLocationIndex } from '@/lib/bookOfKnowledge/buildMonsterLocationIndex'
import type { MonsterKnowledgeEntry } from '@/types/bookOfKnowledge/monsterKnowledge'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { Item } from '@/types/items/item'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Monster } from '@/types/monsters/monster'

type BuildMonsterKnowledgeEntriesArgs = {
  monsters: Monster[]
  itemsById: Record<string, Item>
  mapConfig: MapConfig
  tilesByPartId: Record<string, MapTilePlacement[]>
  dungeonsById: Record<string, Dungeon>
}

function buildSearchText(entry: Omit<MonsterKnowledgeEntry, 'searchText'>): string {
  const parts = [
    entry.name,
    entry.id,
    String(entry.level),
    ...entry.drops.map((d) => `${d.itemName} ${d.itemId}`),
    ...entry.locations.map(
      (l) => `${l.regionName} ${l.placeName} ${l.dungeonName ?? ''} ${l.kind}`,
    ),
  ]

  return parts.join('\n')
}

export function buildMonsterKnowledgeEntries(
  args: BuildMonsterKnowledgeEntriesArgs,
): MonsterKnowledgeEntry[] {
  const locationIndex = buildMonsterLocationIndex({
    mapConfig: args.mapConfig,
    tilesByPartId: args.tilesByPartId,
    dungeonsById: args.dungeonsById,
  })

  return args.monsters
    .map((monster) => {
      const drops = (monster.drops ?? []).map((drop) => {
        const item = args.itemsById[drop.id]
        return {
          itemId: drop.id,
          itemName: item?.name ?? drop.id,
          dropRate: drop.dropRate,
          itemTab: item?.type === 'equipment' ? ('equipment' as const) : ('items' as const),
        }
      })

      const locations = locationIndex[monster.id] ?? []

      const withoutSearch: Omit<MonsterKnowledgeEntry, 'searchText'> = {
        id: monster.id,
        name: monster.name,
        level: monster.level,
        hp: monster.hp,
        atk: monster.atk,
        lowAtk: monster.lowAtk,
        highAtk: monster.highAtk,
        speed: monster.speed,
        lowGold: monster.lowGold,
        highGold: monster.highGold,
        exp: monster.exp,
        respawn: monster.respawn,
        drops,
        locations,
      }

      return {
        ...withoutSearch,
        searchText: buildSearchText(withoutSearch),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

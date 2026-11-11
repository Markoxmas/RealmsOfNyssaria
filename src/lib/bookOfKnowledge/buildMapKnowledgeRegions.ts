import { findQuestsRelatedToMapPlace } from '@/lib/bookOfKnowledge/findQuestsRelatedToMapPlace'
import { resolveDungeons } from '@/lib/dungeons/resolveDungeons'
import { resolveBoss } from '@/lib/monsters/resolveBoss'
import { resolveMonsters } from '@/lib/monsters/resolveMonsters'
import { resolveProfessionGatherGroups } from '@/lib/professions/resolveProfessionGatherGroups'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapKnowledgePlace, MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { Item } from '@/types/items/item'
import type { Monster } from '@/types/monsters/monster'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

type BuildMapKnowledgeRegionsArgs = {
  mapConfig: MapConfig
  tilesByPartId: Record<string, MapTilePlacement[]>
  monstersById: Record<string, Monster>
  dungeonsById: Record<string, Dungeon>
  professions: Profession[]
  itemsById: Record<string, Item>
  quests: Quest[]
}

function buildPlace(
  partId: string,
  tile: MapTilePlacement,
  args: BuildMapKnowledgeRegionsArgs,
): MapKnowledgePlace {
  const monsters = resolveMonsters(tile.monsterBattle ?? [], args.monstersById).map((monster) => ({
    id: monster.id,
    name: monster.name,
  }))
  const dungeons = resolveDungeons(tile.dungeons ?? [], args.dungeonsById).map((dungeon) => ({
    id: dungeon.id,
    name: dungeon.name,
  }))
  const bossMonster = resolveBoss(tile.boss, args.monstersById)
  const boss = bossMonster ? { id: bossMonster.id, name: bossMonster.name } : undefined

  const gatherGroups = resolveProfessionGatherGroups(
    tile.items ?? [],
    args.professions,
    args.itemsById,
  )
  const gatherEntries = gatherGroups.flatMap((group) =>
    group.items.map((item) => ({
      professionId: group.profession.id,
      professionName: group.profession.name,
      itemId: item.id,
      itemName: item.name,
    })),
  )

  const relatedQuests = findQuestsRelatedToMapPlace(
    tile,
    args.quests,
    args.monstersById,
    args.dungeonsById,
  )

  return {
    partId,
    row: tile.row,
    col: tile.col,
    placeName: tile.place ?? '',
    monsters,
    dungeons,
    boss,
    gatherEntries,
    relatedQuests,
  }
}

export function buildMapKnowledgeRegions(args: BuildMapKnowledgeRegionsArgs): MapKnowledgeRegion[] {
  const regions = args.mapConfig.parts.map((part) => {
    const tiles = args.tilesByPartId[part.id] ?? []
    const placeTiles = tiles.filter((tile): tile is MapTilePlacement & { place: string } =>
      Boolean(tile.place),
    )

    const places = placeTiles
      .map((tile) => buildPlace(part.id, tile, args))
      .sort((a, b) => a.placeName.localeCompare(b.placeName))

    return {
      id: part.id,
      name: part.name,
      mapRow: part.row,
      mapCol: part.col,
      mapGridSize: args.mapConfig.size,
      places,
    }
  })

  return regions.sort((a, b) => a.name.localeCompare(b.name))
}

import { resolveProfessionGatherGroups } from '@/lib/professions/resolveProfessionGatherGroups'
import type { ItemSource } from '@/types/bookOfKnowledge/itemKnowledge'
import type { Craft } from '@/types/professions/craft'
import type { Item } from '@/types/items/item'
import type { MapConfig } from '@/types/map/mapConfig'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Monster } from '@/types/monsters/monster'
import type { Profession } from '@/types/professions/profession'
import type { Quest } from '@/types/quests/quest'

type BuildItemSourcesIndexArgs = {
  mapConfig: MapConfig
  tilesByPartId: Record<string, MapTilePlacement[]>
  monsters: Monster[]
  quests: Quest[]
  professions: Profession[]
  craftsById: Record<string, Craft>
  itemsById: Record<string, Item>
}

export function buildItemSourcesIndex(args: BuildItemSourcesIndexArgs): Record<string, ItemSource[]> {
  const index: Record<string, ItemSource[]> = {}

  function push(itemId: string, source: ItemSource) {
    if (!index[itemId]) {
      index[itemId] = []
    }

    index[itemId].push(source)
  }

  for (const monster of args.monsters) {
    for (const drop of monster.drops ?? []) {
      push(drop.id, {
        kind: 'monster-drop',
        monsterId: monster.id,
        monsterName: monster.name,
        dropRate: drop.dropRate,
      })
    }
  }

  for (const part of args.mapConfig.parts) {
    const tiles = args.tilesByPartId[part.id] ?? []

    for (const tile of tiles) {
      if (!tile.place || !tile.items?.length) {
        continue
      }

      const groups = resolveProfessionGatherGroups(
        tile.items,
        args.professions,
        args.itemsById,
      )

      for (const group of groups) {
        for (const item of group.items) {
          push(item.id, {
            kind: 'gather',
            regionName: part.name,
            placeName: tile.place,
            partId: part.id,
            row: tile.row,
            col: tile.col,
            professionId: group.profession.id,
            professionName: group.profession.name,
          })
        }
      }
    }
  }

  for (const quest of args.quests) {
    for (const reward of quest.rewards) {
      push(reward.id, {
        kind: 'quest-reward',
        questId: quest.id,
        questTitle: quest.title,
        amount: reward.amount,
      })
    }
  }

  for (const profession of args.professions) {
    if (profession.kind !== 'craft') {
      continue
    }

    for (const craftId of profession.items) {
      const craft = args.craftsById[craftId]
      if (!craft) {
        continue
      }

      for (const output of craft.output) {
        push(output.id, {
          kind: 'craft',
          craftId: craft.id,
          professionId: profession.id,
          professionName: profession.name,
          outputAmount: output.amount,
          craftLevel: craft.level,
        })
      }
    }
  }

  return index
}

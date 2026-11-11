import { getFightableMonsterIdsAtMapTile } from '@/lib/bookOfKnowledge/getFightableMonsterIdsAtMapTile'
import type { Dungeon } from '@/types/dungeons/dungeon'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Monster } from '@/types/monsters/monster'
import type { Quest } from '@/types/quests/quest'

function monsterDropItemIds(monster: Monster): string[] {
  return (monster.drops ?? []).map((drop) => drop.id)
}

function collectItemAvailableAtPlace(
  itemId: string,
  placeItemIds: string[],
  fightableMonsterIds: string[],
  monstersById: Record<string, Monster>,
): boolean {
  if (placeItemIds.includes(itemId)) {
    return true
  }

  return fightableMonsterIds.some((monsterId) => {
    const monster = monstersById[monsterId]
    return monster ? monsterDropItemIds(monster).includes(itemId) : false
  })
}

/** Quests whose objectives can be progressed using activities at this map place. */
export function findQuestsRelatedToMapPlace(
  tile: MapTilePlacement,
  quests: Quest[],
  monstersById: Record<string, Monster>,
  dungeonsById: Record<string, Dungeon>,
): { id: string; title: string }[] {
  const placeItemIds = tile.items ?? []
  const fightableMonsterIds = getFightableMonsterIdsAtMapTile(tile, dungeonsById)

  const related = quests.flatMap((quest) => {
    const matches = quest.assignments.some((assignment) => {
      switch (assignment.type) {
        case 'kill':
          return fightableMonsterIds.includes(assignment.targetId)
        case 'gather':
          return placeItemIds.includes(assignment.targetId)
        case 'collect':
          return collectItemAvailableAtPlace(
            assignment.targetId,
            placeItemIds,
            fightableMonsterIds,
            monstersById,
          )
        case 'craft':
          return false
        default:
          return false
      }
    })

    return matches ? [{ id: quest.id, title: quest.title }] : []
  })

  return related.sort((a, b) => a.title.localeCompare(b.title))
}

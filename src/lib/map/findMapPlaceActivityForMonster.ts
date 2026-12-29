import { defaultDungeonsById } from '@/config/default/loaders/dungeons'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { buildMonsterLocationIndex } from '@/lib/bookOfKnowledge/buildMonsterLocationIndex'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'

const monsterLocationIndex = buildMonsterLocationIndex({
  mapConfig: defaultMapConfig,
  tilesByPartId: defaultMapPartTilesById,
  dungeonsById: defaultDungeonsById,
})

/** First map place where the monster can be fought (prefers direct battle tiles). */
export function findMapPlaceActivityForMonster(
  monsterId: string,
): PlaceActivityContext | undefined {
  const locations = monsterLocationIndex[monsterId]
  if (!locations || locations.length === 0) {
    return undefined
  }

  const location =
    locations.find((entry) => entry.kind === 'battle') ??
    locations.find((entry) => entry.kind === 'boss') ??
    locations[0]

  return {
    partId: location.partId,
    row: location.row,
    col: location.col,
    placeName: location.placeName,
  }
}
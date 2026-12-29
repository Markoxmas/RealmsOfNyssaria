import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import type { PlaceActivityContext } from '@/types/map/placeActivityContext'

const partIdsInWorldOrder = defaultMapConfig.parts.map((part) => part.id)

/** First map place that lists the gather item (world part order, then tile scan). */
export function findMapPlaceActivityForGatherItem(
  itemId: string,
): PlaceActivityContext | undefined {
  for (const partId of partIdsInWorldOrder) {
    const tiles = defaultMapPartTilesById[partId] ?? []

    for (const tile of tiles) {
      if (!tile.place || !tile.items?.includes(itemId)) {
        continue
      }

      return {
        partId,
        row: tile.row,
        col: tile.col,
        placeName: tile.place,
      }
    }
  }

  return undefined
}
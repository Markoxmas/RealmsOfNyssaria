import type { MapTileRotate } from '@/types/map/mapTileRotate'

/** Cycles 0 → 1 → 2 → 3 → 0 (undefined means no rotation). */
export function nextTileRotate(rotate: MapTileRotate | undefined): MapTileRotate | undefined {
  if (rotate === undefined) {
    return 1
  }

  if (rotate === 3) {
    return undefined
  }

  return (rotate + 1) as MapTileRotate
}

import { isPassableMapObjectAsset } from '@/lib/map/isPassableMapObjectAsset'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { MapTilePlacement } from '@/types/map/mapTilePlacement'
import type { Mount } from '@/types/mounts/mount'

/** Whether a tile can be walked as an intermediate step with the owned mounts. */
export function isMapTerrainTraversable(
  terrainType: MapTerrainType,
  tile: MapTilePlacement | undefined,
  ownedMounts: Mount[],
): boolean {
  if (terrainType === 'sea') {
    return ownedMounts.some((mount) => mount.type === 'sea')
  }

  if (terrainType === 'mountain') {
    return ownedMounts.some((mount) => mount.type === 'mountain')
  }

  if (terrainType === 'object') {
    return isPassableMapObjectAsset(tile?.asset)
  }

  return true
}

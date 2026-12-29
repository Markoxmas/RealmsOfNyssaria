import { getActiveMountForTerrain } from '@/lib/mounts/getActiveMountForTerrain'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { Mount } from '@/types/mounts/mount'

export function getMountSpeedIncreasePercentForTerrain(
  terrainType: MapTerrainType,
  ownedMounts: Mount[],
): number {
  return getActiveMountForTerrain(terrainType, ownedMounts)?.speedIncreasePercent ?? 0
}

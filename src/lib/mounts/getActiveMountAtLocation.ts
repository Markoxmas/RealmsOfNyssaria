import { defaultMapPartTilesById } from '@/config/default/loaders/map'
import { getMapTerrainTypeAtLocation } from '@/lib/map/getMapTerrainTypeAtLocation'
import { getActiveMountForTerrain } from '@/lib/mounts/getActiveMountForTerrain'
import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { Mount } from '@/types/mounts/mount'

export function getActiveMountAtLocation(
  location: CharacterMapLocation,
  ownedMounts: Mount[],
): Mount | undefined {
  const terrainType = getMapTerrainTypeAtLocation(location, defaultMapPartTilesById)
  return getActiveMountForTerrain(terrainType, ownedMounts)
}

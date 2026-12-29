import { getTerrainTypeForMountBonus } from '@/lib/mounts/getTerrainTypeForMountBonus'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { Mount } from '@/types/mounts/mount'

const generalMountTerrains: ReadonlySet<MapTerrainType> = new Set([
  'road',
  'grass',
  'desert',
  'swamp',
])

export function mountAppliesToTerrain(mount: Mount, terrainType: MapTerrainType): boolean {
  const terrain = getTerrainTypeForMountBonus(terrainType)

  if (mount.type === 'general') {
    return generalMountTerrains.has(terrain)
  }

  return mount.type === terrain
}

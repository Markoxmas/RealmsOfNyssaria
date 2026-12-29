import type { MapTerrainType } from '@/types/map/mapTerrainType'

/** Passable objects use grass mount bonuses (grass-equivalent travel). */
export function getTerrainTypeForMountBonus(terrainType: MapTerrainType): MapTerrainType {
  return terrainType === 'object' ? 'grass' : terrainType
}

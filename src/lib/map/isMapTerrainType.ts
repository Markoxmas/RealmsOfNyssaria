import {
  mapTerrainTypeIds,
  type MapTerrainType,
} from '@/types/map/mapTerrainType'

export function isMapTerrainType(value: unknown): value is MapTerrainType {
  return (
    typeof value === 'string' &&
    (mapTerrainTypeIds as string[]).includes(value)
  )
}
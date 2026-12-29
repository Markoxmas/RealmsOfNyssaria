import type { CharacterMapLocation } from '@/types/character/characterMapLocation'
import type { MapTerrainType } from '@/types/map/mapTerrainType'
import type { Mount } from '@/types/mounts/mount'

export type TravelNavCell = {
  location: CharacterMapLocation
  terrainType: MapTerrainType
  /** Intermediate passability with the current owned mounts. */
  traversable: boolean
  speedIncreasePercent: number
  enterMs: number
  mount: Mount | undefined
}

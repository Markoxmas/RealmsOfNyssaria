import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapTerrainType } from '@/types/map/mapTerrainType'

const MS_PER_MINUTE = 60_000

/** Time to enter one tile of the given terrain at the character travel speed. */
export function getTravelMsPerTerrainTile(
  terrainType: MapTerrainType,
  travelSpeed: number,
  travelConfig: GameTravelConfig,
): number {
  const minutes = travelConfig.terrainMinutesPerTile[terrainType]
  const speed = travelSpeed > 0 ? travelSpeed : 1
  const reference = travelConfig.referenceTravelSpeed
  return Math.round(minutes * MS_PER_MINUTE * (reference / speed))
}
import type { GameTravelConfig } from '@/types/game/gameTravelConfig'
import type { MapTerrainType } from '@/types/map/mapTerrainType'

const MS_PER_MINUTE = 60_000

/** Time to enter one tile of the given terrain at travel speed, after mount bonuses. */
export function getTravelMsPerTerrainTile(
  terrainType: MapTerrainType,
  travelSpeed: number,
  travelConfig: GameTravelConfig,
  speedIncreasePercent = 0,
): number {
  const minutes = travelConfig.terrainMinutesPerTile[terrainType]
  const speed = travelSpeed > 0 ? travelSpeed : 1
  const bonus = speedIncreasePercent > 0 ? speedIncreasePercent : 0
  const effectiveSpeed = speed * (1 + bonus / 100)
  const reference = travelConfig.referenceTravelSpeed
  return Math.round(minutes * MS_PER_MINUTE * (reference / effectiveSpeed))
}

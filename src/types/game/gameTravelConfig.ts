import type { GameCharacterLevelingConfig } from '@/types/game/gameCharacterLevelingConfig'
import type { GameInventoryConfig } from '@/types/game/gameInventoryConfig'
import type { MapTerrainType } from '@/types/map/mapTerrainType'

export type GameTravelTerrainMinutesPerTile = Record<MapTerrainType, number>

export type GameTravelConfig = {
  /** Character travel speed (squares/hour) assumed by `terrainMinutesPerTile` values. */
  referenceTravelSpeed: number
  terrainMinutesPerTile: GameTravelTerrainMinutesPerTile
}

export type GameConfig = {
  character: {
    leveling: GameCharacterLevelingConfig
  }
  inventory: GameInventoryConfig
  travel: GameTravelConfig
}
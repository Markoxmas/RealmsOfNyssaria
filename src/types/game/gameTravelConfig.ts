import type { GameCharacterLevelingConfig } from '@/types/game/gameCharacterLevelingConfig'
import type { GameEquipmentConfig } from '@/types/game/gameEquipmentConfig'
import type { GameCombatConfig } from '@/types/game/gameCombatConfig'
import type { GameInventoryConfig } from '@/types/game/gameInventoryConfig'
import type { GameRatingPerPercentConfig } from '@/types/game/gameRatingConversionConfig'
import type { GameSchedulingConfig } from '@/types/game/gameSchedulingConfig'
import type { MapTerrainType } from '@/types/map/mapTerrainType'

export type GameTravelTerrainMinutesPerTile = Record<MapTerrainType, number>

export type GameTravelConfig = {
  /** Character travel speed (squares/hour) assumed by `terrainMinutesPerTile` values. */
  referenceTravelSpeed: number
  terrainMinutesPerTile: GameTravelTerrainMinutesPerTile
}

export type GameConfig = {
  scheduling: GameSchedulingConfig
  combat: GameCombatConfig
  character: {
    leveling: GameCharacterLevelingConfig
    /** Rating points required per +1% on mapped combat stats. */
    ratingPerPercent: GameRatingPerPercentConfig
  }
  inventory: GameInventoryConfig
  equipment: GameEquipmentConfig
  travel: GameTravelConfig
}
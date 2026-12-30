import { defaultGameConfig } from '@/config/default/loaders/game'
import type { GameCharacterLevelingConfig } from '@/types/game/gameCharacterLevelingConfig'

/** Loaded character leveling curve from game.yaml. */
export function getCharacterLevelingConfig(): GameCharacterLevelingConfig {
  return defaultGameConfig.character.leveling
}
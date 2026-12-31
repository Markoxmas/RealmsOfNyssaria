import type { GameConfig } from '@/types/game/gameTravelConfig'

export function getCombatMaxSingleFightDurationMs(config: GameConfig): number {
  return config.combat.maxSingleFightSeconds * 1000
}
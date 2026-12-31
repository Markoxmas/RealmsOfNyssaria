import type { GameConfig } from '@/types/game/gameTravelConfig'

export function getCombatResurrectionDurationMs(config: GameConfig): number {
  return config.combat.resurrectionSeconds * 1000
}
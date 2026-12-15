import type { BattleEvent } from '@/types/battle/battleEvent'

export function getCharacterShieldAtEventTime(
  events: BattleEvent[],
  nowMs: number,
): number {
  let shield = 0

  for (const event of events) {
    if (event.at > nowMs) {
      break
    }
    shield = event.characterShield
  }

  return shield
}
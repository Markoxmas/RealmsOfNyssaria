import type { BattleEvent } from '@/types/battle/battleEvent'
import type { CombatFloatingTextItem } from '@/types/battle/combatFloatingText'

function jitterForEventIndex(eventIndex: number, salt: number): number {
  const raw = (eventIndex * 31 + salt * 17) % 11
  return raw - 5
}

/** Maps a battle event to zero, one, or two floating combat numbers (damage + heal). */
export function getCombatFloatingTextsFromEvent(
  event: BattleEvent,
  eventIndex: number,
  spawnedAtMs: number,
): CombatFloatingTextItem[] {
  const items: CombatFloatingTextItem[] = []

  if (event.damage > 0) {
    const target = event.attacker === 'character' ? 'monster' : 'character'
    items.push({
      id: `${eventIndex}-damage`,
      kind: 'damage',
      target,
      value: Math.round(event.damage),
      isCrit: event.isCrit,
      spawnedAtMs,
      jitterPx: jitterForEventIndex(eventIndex, 0),
    })
  }

  if (event.heal > 0) {
    items.push({
      id: `${eventIndex}-heal`,
      kind: 'heal',
      target: 'character',
      value: Math.round(event.heal),
      isCrit: false,
      spawnedAtMs,
      jitterPx: jitterForEventIndex(eventIndex, 1),
    })
  }

  return items
}
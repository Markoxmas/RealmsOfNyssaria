import type { NextBattleEvent } from '@/types/battle/nextBattleEvent'

/** Picks the sooner upcoming attack; character wins ties. */
export function nextBattleEvent(args: {
  characterNextAttackAt: number
  monsterNextAttackAt: number
}): NextBattleEvent {
  if (args.characterNextAttackAt <= args.monsterNextAttackAt) {
    return {
      at: args.characterNextAttackAt,
      attacker: 'character',
    }
  }

  return {
    at: args.monsterNextAttackAt,
    attacker: 'monster',
  }
}

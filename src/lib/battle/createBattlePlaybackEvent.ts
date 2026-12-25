import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'

/** Builds a timed battle event, including optional skill/cast playback fields. */
export function createBattlePlaybackEvent(args: {
  at: number
  battleIndex: number
  attacker: BattleAttacker
  damage: number
  characterHp: number
  characterMaxHp: number
  characterShield: number
  monsterHp: number
  isCrit: boolean
  isBlocked: boolean
  heal: number
  skillId?: string
  kind?: 'hit' | 'castStart'
  castEndsAt?: number
}): BattleEvent {
  return {
    at: args.at,
    battleIndex: args.battleIndex,
    attacker: args.attacker,
    damage: args.damage,
    characterHp: args.characterHp,
    characterMaxHp: args.characterMaxHp,
    characterShield: args.characterShield,
    monsterHp: args.monsterHp,
    isCrit: args.isCrit,
    isBlocked: args.isBlocked,
    heal: args.heal,
    ...(args.skillId ? { skillId: args.skillId } : {}),
    ...(args.kind ? { kind: args.kind } : {}),
    ...(args.castEndsAt !== undefined ? { castEndsAt: args.castEndsAt } : {}),
  }
}

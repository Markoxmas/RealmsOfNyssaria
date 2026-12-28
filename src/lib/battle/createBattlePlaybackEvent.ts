import type { BattleActorRuntime } from '@/types/battle/battleActorRuntime'
import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleEventKind } from '@/types/battle/battleEventKind'

export function battlePlaybackCharacterResourceFields(character: BattleActorRuntime): {
  characterResource: number
  characterMaxResource: number
} {
  return {
    characterResource: character.resource,
    characterMaxResource: character.maxResource,
  }
}

/** Builds a timed battle event, including optional skill/cast/DoT playback fields. */
export function createBattlePlaybackEvent(args: {
  at: number
  battleIndex: number
  attacker: BattleAttacker
  damage: number
  characterHp: number
  characterMaxHp: number
  characterResource: number
  characterMaxResource: number
  characterShield: number
  monsterHp: number
  isCrit: boolean
  isBlocked: boolean
  heal: number
  skillId?: string
  kind?: BattleEventKind
  castEndsAt?: number
  dotExpiresAt?: number
  buffExpiresAt?: number
  triggeredBySkillId?: string
  consumableItemId?: string
  consumableReadyAt?: number
}): BattleEvent {
  return {
    at: args.at,
    battleIndex: args.battleIndex,
    attacker: args.attacker,
    damage: args.damage,
    characterHp: args.characterHp,
    characterMaxHp: args.characterMaxHp,
    characterResource: args.characterResource,
    characterMaxResource: args.characterMaxResource,
    characterShield: args.characterShield,
    monsterHp: args.monsterHp,
    isCrit: args.isCrit,
    isBlocked: args.isBlocked,
    heal: args.heal,
    ...(args.skillId ? { skillId: args.skillId } : {}),
    ...(args.kind ? { kind: args.kind } : {}),
    ...(args.castEndsAt !== undefined ? { castEndsAt: args.castEndsAt } : {}),
    ...(args.dotExpiresAt !== undefined ? { dotExpiresAt: args.dotExpiresAt } : {}),
    ...(args.buffExpiresAt !== undefined ? { buffExpiresAt: args.buffExpiresAt } : {}),
    ...(args.triggeredBySkillId ? { triggeredBySkillId: args.triggeredBySkillId } : {}),
    ...(args.consumableItemId ? { consumableItemId: args.consumableItemId } : {}),
    ...(args.consumableReadyAt !== undefined ? { consumableReadyAt: args.consumableReadyAt } : {}),
  }
}

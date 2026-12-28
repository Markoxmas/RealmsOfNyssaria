import type { BattleAttacker } from '@/types/battle/battleAttacker'
import type { BattleEventKind } from '@/types/battle/battleEventKind'

/** A single timed combat change produced by the battle simulator. */
export type BattleEvent = {
  at: number
  /** 0-based index of the fight within a multi-kill task. */
  battleIndex: number
  attacker: BattleAttacker
  /** Damage applied to the defender after defenses (0 when blocked). */
  damage: number
  characterHp: number
  characterMaxHp: number
  characterResource?: number
  characterMaxResource?: number
  characterShield: number
  monsterHp: number
  isCrit: boolean
  isBlocked: boolean
  /** HP restored to the character from bloodsuck on this event. */
  heal: number
  /** Skill used for this event, when the combatant is on a skill rotation. */
  skillId?: string
  /**
   * `castStart` marks the beginning of a cast or channel.
   * `dotApply` marks a DoT landing with no immediate damage.
   * `dotTick` is one DoT damage pulse.
   * `channelTick` is one channel damage pulse.
   * `buffApply` marks a buff or debuff landing with no immediate damage.
   * Omitted events are hits or bookkeeping.
   */
  kind?: BattleEventKind
  /** When the matching cast or channel will finish, present on `castStart` events. */
  castEndsAt?: number
  /** When the applied DoT expires, present on `dotApply` and `dotTick` events. */
  dotExpiresAt?: number
  /** When the applied buff expires, present on `buffApply` events. */
  buffExpiresAt?: number
  /** Primary skill that proc'd this dot or buff apply, when applicable. */
  triggeredBySkillId?: string
  /** Consumable template id used on `consumableUse` events. */
  consumableItemId?: string
  /** When the same consumable id can be used again, present on `consumableUse`. */
  consumableReadyAt?: number
}

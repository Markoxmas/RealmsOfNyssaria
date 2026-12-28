import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { Skill } from '@/types/skills/skill'

/** Mutable per-fight timers and pending damage for one combatant. */
export type BattleActorRuntime = {
  /** Unbuffed snapshot used as the base for live stat modifiers. */
  baseCombatant: BattleCombatant
  combatant: BattleCombatant
  hp: number
  shield: number
  /** Current class combat resource during the fight. */
  resource: number
  /** Max class combat resource for this fight (updates on level-up between kills). */
  maxResource: number
  usesSkills: boolean
  skillReadyAtById: Record<string, number>
  gcdReadyAt: number
  busyUntil: number
  nextAutoAttackAt: number
  pendingDamageAt: number | null
  pendingSkill: Skill | null
  /**
   * `castStart` wakes the sim when a cast or channel begins.
   * `hit` resolves a landing.
   * `channelTick` resolves the next channel pulse.
   */
  pendingPhase: 'castStart' | 'hit' | 'channelTick' | null
  pendingSkillStartedAt: number | null
  /** 1-based next channel tick, or null when the actor is not channeling. */
  pendingChannelTickIndex: number | null
}

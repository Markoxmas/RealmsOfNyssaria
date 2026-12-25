import type { BattleCombatant } from '@/types/battle/battleCombatant'
import type { Skill } from '@/types/skills/skill'

/** Mutable per-fight timers and pending damage for one combatant. */
export type BattleActorRuntime = {
  combatant: BattleCombatant
  hp: number
  shield: number
  usesSkills: boolean
  skillReadyAtById: Record<string, number>
  gcdReadyAt: number
  busyUntil: number
  nextAutoAttackAt: number
  pendingDamageAt: number | null
  pendingSkill: Skill | null
  /** `castStart` wakes the sim when a cast begins; `hit` resolves damage. */
  pendingPhase: 'castStart' | 'hit' | null
  pendingSkillStartedAt: number | null
}

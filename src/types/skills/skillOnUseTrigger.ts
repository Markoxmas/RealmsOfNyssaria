import type { SkillAffectedTarget } from '@/types/skills/skillAffectedTarget'

/** Chance to apply another skill when a casting spell or physical attack is used. */
export type SkillOnUseTrigger = {
  /** Probability in [0, 1] per trigger roll. */
  chance: number
  /** Instant effect skill id (dot or buff only). */
  skillId: string
  /** Who receives the proc: self (buff on caster) or enemy (DoT/debuff on opponent). */
  target: SkillAffectedTarget
}
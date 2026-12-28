import type { SkillAffectedStat } from '@/types/skills/skillAffectedStat'
import type { SkillAffectedTarget } from '@/types/skills/skillAffectedTarget'
import type { SkillOnUseTrigger } from '@/types/skills/skillOnUseTrigger'
import type { SkillScalingStat } from '@/types/skills/skillScalingStat'
import type { SkillType } from '@/types/skills/skillType'

type SkillOnUseTriggerFields = {
  onUseTriggers?: SkillOnUseTrigger[]
}

type SkillCommon = {
  id: string
  name: string
  /** Icon asset name under public/assets/skills/ without extension. */
  icon: string
  skillType: SkillType
  cooldown: number
  duration: number
  /** Class combat resource spent when the skill begins (default 1 in config). */
  resourceCost: number
}

type SkillDamageFields = {
  baseDmg: number
  coefficient: number
  scalingStat: SkillScalingStat
}

export type CastingSpellSkill = SkillCommon & {
  skillType: 'casting-spell'
} & SkillDamageFields &
  SkillOnUseTriggerFields

export type PhysicalAttackSkill = SkillCommon & {
  skillType: 'physical-attack'
} & SkillDamageFields &
  SkillOnUseTriggerFields

export type DotSkill = SkillCommon & {
  skillType: 'dot'
  tickCount: number
} & SkillDamageFields

export type ChannelingSpellSkill = SkillCommon & {
  skillType: 'channeling-spell'
  tickCount: number
} & SkillDamageFields

export type BuffSkill = SkillCommon & {
  skillType: 'buff'
  affected: SkillAffectedTarget
  affectedStats: SkillAffectedStat[]
}

export type Skill =
  | CastingSpellSkill
  | PhysicalAttackSkill
  | DotSkill
  | ChannelingSpellSkill
  | BuffSkill
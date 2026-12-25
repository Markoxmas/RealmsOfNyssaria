import type { Skill } from '@/types/skills/skill'

type DamageSkill = Extract<Skill, { baseDmg: number }>

/** Skill damage before variance, crit, and defenses: baseDmg + coefficient × scaling stat. */
export function calculateSkillBaseDamage(skill: DamageSkill, scalingStatValue: number): number {
  return skill.baseDmg + skill.coefficient * scalingStatValue
}

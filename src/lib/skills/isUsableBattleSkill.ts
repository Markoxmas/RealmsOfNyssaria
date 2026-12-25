import type { Skill } from '@/types/skills/skill'

/** Casting spells, physical attacks, and DoTs are resolved in the current combat sim. */
export function isUsableBattleSkill(skill: Skill): boolean {
  return (
    skill.skillType === 'casting-spell' ||
    skill.skillType === 'physical-attack' ||
    skill.skillType === 'dot'
  )
}

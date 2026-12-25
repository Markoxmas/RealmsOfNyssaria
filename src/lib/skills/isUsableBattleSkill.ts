import type { Skill } from '@/types/skills/skill'

/** Casting spells and physical attacks are resolved in the current combat sim. */
export function isUsableBattleSkill(skill: Skill): boolean {
  return skill.skillType === 'casting-spell' || skill.skillType === 'physical-attack'
}

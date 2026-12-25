import type { Skill } from '@/types/skills/skill'

/** Casting spells, physical attacks, DoTs, channels, and buffs are resolved in combat. */
export function isUsableBattleSkill(skill: Skill): boolean {
  return (
    skill.skillType === 'casting-spell' ||
    skill.skillType === 'physical-attack' ||
    skill.skillType === 'dot' ||
    skill.skillType === 'channeling-spell' ||
    skill.skillType === 'buff'
  )
}

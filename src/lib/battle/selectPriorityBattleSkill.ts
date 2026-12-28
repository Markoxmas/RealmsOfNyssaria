import { isUsableBattleSkill } from '@/lib/skills/isUsableBattleSkill'
import type { Skill } from '@/types/skills/skill'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Picks the first ready combat skill, slot 1 first. Active DoTs and buffs count as not ready. */
export function selectPriorityBattleSkill(args: {
  loadout: SkillLoadout
  skillsById: Record<string, Skill>
  skillReadyAtById: Record<string, number>
  nowMs: number
  activeDotExpiresAtBySkillId?: Record<string, number>
  activeBuffExpiresAtBySkillId?: Record<string, number>
  resource?: number
  maxResource?: number
}): Skill | null {
  for (const skillId of args.loadout) {
    if (skillId === null) {
      continue
    }

    const skill = args.skillsById[skillId]
    if (!skill || !isUsableBattleSkill(skill)) {
      continue
    }

    const readyAt = args.skillReadyAtById[skill.id] ?? 0
    if (readyAt > args.nowMs) {
      continue
    }

    const dotExpiresAt = args.activeDotExpiresAtBySkillId?.[skill.id] ?? 0
    if (skill.skillType === 'dot' && dotExpiresAt > args.nowMs) {
      continue
    }

    const buffExpiresAt = args.activeBuffExpiresAtBySkillId?.[skill.id] ?? 0
    if (skill.skillType === 'buff' && buffExpiresAt > args.nowMs) {
      continue
    }

    if (
      args.maxResource !== undefined &&
      args.maxResource > 0 &&
      args.resource !== undefined &&
      args.resource < skill.resourceCost
    ) {
      continue
    }

    return skill
  }

  return null
}

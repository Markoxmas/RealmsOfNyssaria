import { isUsableBattleSkill } from '@/lib/skills/isUsableBattleSkill'
import type { Skill } from '@/types/skills/skill'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Earliest cooldown, DoT expiry, or buff expiry among usable loadout skills, or null when none exist. */
export function getEarliestBattleSkillReadyAt(args: {
  loadout: SkillLoadout
  skillsById: Record<string, Skill>
  skillReadyAtById: Record<string, number>
  activeDotExpiresAtBySkillId?: Record<string, number>
  activeBuffExpiresAtBySkillId?: Record<string, number>
}): number | null {
  let earliest: number | null = null

  for (const skillId of args.loadout) {
    if (skillId === null) {
      continue
    }

    const skill = args.skillsById[skillId]
    if (!skill || !isUsableBattleSkill(skill)) {
      continue
    }

    const cooldownReadyAt = args.skillReadyAtById[skill.id] ?? 0
    const dotExpiresAt =
      skill.skillType === 'dot' ? (args.activeDotExpiresAtBySkillId?.[skill.id] ?? 0) : 0
    const buffExpiresAt =
      skill.skillType === 'buff' ? (args.activeBuffExpiresAtBySkillId?.[skill.id] ?? 0) : 0
    const readyAt = Math.max(cooldownReadyAt, dotExpiresAt, buffExpiresAt)
    if (earliest === null || readyAt < earliest) {
      earliest = readyAt
    }
  }

  return earliest
}

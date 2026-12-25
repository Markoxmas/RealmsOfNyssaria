import { isUsableBattleSkill } from '@/lib/skills/isUsableBattleSkill'
import type { Skill } from '@/types/skills/skill'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Earliest cooldown expiry among usable loadout skills, or null when none exist. */
export function getEarliestBattleSkillReadyAt(args: {
  loadout: SkillLoadout
  skillsById: Record<string, Skill>
  skillReadyAtById: Record<string, number>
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

    const readyAt = args.skillReadyAtById[skill.id] ?? 0
    if (earliest === null || readyAt < earliest) {
      earliest = readyAt
    }
  }

  return earliest
}

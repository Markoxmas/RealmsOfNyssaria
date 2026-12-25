import { isUsableBattleSkill } from '@/lib/skills/isUsableBattleSkill'
import type { Skill } from '@/types/skills/skill'
import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Picks the first ready casting spell or physical attack, slot 1 first. */
export function selectPriorityBattleSkill(args: {
  loadout: SkillLoadout
  skillsById: Record<string, Skill>
  skillReadyAtById: Record<string, number>
  nowMs: number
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

    return skill
  }

  return null
}

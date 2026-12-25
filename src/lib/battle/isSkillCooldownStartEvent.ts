import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

/** True when this event starts a skill cooldown (cast begin, physical hit, DoT apply, or buff apply). */
export function isSkillCooldownStartEvent(
  event: BattleEvent,
  skillsById: Record<string, Skill>,
): boolean {
  if (!event.skillId) {
    return false
  }

  if (event.kind === 'castStart' || event.kind === 'dotApply' || event.kind === 'buffApply') {
    return true
  }

  return skillsById[event.skillId]?.skillType === 'physical-attack'
}

import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

/** True when this event starts a skill cooldown (cast begin, physical hit, or DoT apply). */
export function isSkillCooldownStartEvent(
  event: BattleEvent,
  skillsById: Record<string, Skill>,
): boolean {
  if (!event.skillId) {
    return false
  }

  if (event.kind === 'castStart' || event.kind === 'dotApply') {
    return true
  }

  return skillsById[event.skillId]?.skillType === 'physical-attack'
}

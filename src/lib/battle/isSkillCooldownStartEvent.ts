import type { BattleEvent } from '@/types/battle/battleEvent'
import type { Skill } from '@/types/skills/skill'

/** True when this event starts a skill cooldown (cast begin or instant physical hit). */
export function isSkillCooldownStartEvent(
  event: BattleEvent,
  skillsById: Record<string, Skill>,
): boolean {
  if (!event.skillId) {
    return false
  }

  if (event.kind === 'castStart') {
    return true
  }

  return skillsById[event.skillId]?.skillType === 'physical-attack'
}

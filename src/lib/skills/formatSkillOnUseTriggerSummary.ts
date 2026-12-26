import type { Skill } from '@/types/skills/skill'
import type { SkillOnUseTrigger } from '@/types/skills/skillOnUseTrigger'

function formatChancePercent(chance: number): string {
  return `${Math.round(chance * 100)}%`
}

function formatTriggerLine(
  trigger: SkillOnUseTrigger,
  procName: string,
): string {
  const targetLabel = trigger.target === 'self' ? 'you' : 'enemy'
  return `${formatChancePercent(trigger.chance)} chance to apply ${procName} on ${targetLabel}`
}

/** Human-readable proc lines for tooltips when the skill catalog is available. */
export function formatSkillOnUseTriggerLines(
  skill: Skill,
  skillsById: Record<string, Skill>,
): string[] {
  if (skill.skillType !== 'casting-spell' && skill.skillType !== 'physical-attack') {
    return []
  }

  if (!skill.onUseTriggers?.length) {
    return []
  }

  return skill.onUseTriggers.map((trigger) => {
    const proc = skillsById[trigger.skillId]
    const procName = proc?.name ?? trigger.skillId
    return formatTriggerLine(trigger, procName)
  })
}
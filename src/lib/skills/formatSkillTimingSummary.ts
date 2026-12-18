import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import type { Skill } from '@/types/skills/skill'

/** Always shows CD (including 0s) plus a type-specific duration label. */
export function formatSkillTimingSummary(skill: Skill): string {
  const cooldown = `CD ${formatTaskCountdown(skill.cooldown)}`

  switch (skill.skillType) {
    case 'casting-spell':
      return `${cooldown} · Cast ${formatTaskCountdown(skill.duration)}`
    case 'physical-attack':
      return `${cooldown} · ${skill.duration === 0 ? 'Instant' : formatTaskCountdown(skill.duration)}`
    case 'dot':
      return `${cooldown} · DoT ${formatTaskCountdown(skill.duration)}`
    case 'channeling-spell':
      return `${cooldown} · Channel ${formatTaskCountdown(skill.duration)}`
    case 'buff':
      return `${cooldown} · Duration ${formatTaskCountdown(skill.duration)}`
  }
}

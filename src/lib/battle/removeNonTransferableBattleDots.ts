import { isSkillTransferToNextTarget } from '@/lib/skills/isSkillTransferToNextTarget'
import type { ActiveBattleDot } from '@/types/battle/activeBattleDot'
import type { Skill } from '@/types/skills/skill'

/** Keeps only DoTs flagged to carry across monster kills in the queue chain. */
export function removeNonTransferableBattleDots(
  dots: ActiveBattleDot[],
  skillsById: Record<string, Skill>,
): void {
  for (let index = dots.length - 1; index >= 0; index -= 1) {
    const dot = dots[index]
    if (!dot || !isSkillTransferToNextTarget(skillsById[dot.skillId])) {
      dots.splice(index, 1)
    }
  }
}
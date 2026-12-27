import {
  starterSkillPointCount,
  starterSkillPointsEnabled,
} from '@/app/starterSkillPointsEnabled'

/** Extra points so level 1 starts with `starterSkillPointCount` when the flag is on. */
export function getStarterSkillPointBonus(): number {
  if (!starterSkillPointsEnabled) {
    return 0
  }

  return Math.max(0, starterSkillPointCount - 1)
}

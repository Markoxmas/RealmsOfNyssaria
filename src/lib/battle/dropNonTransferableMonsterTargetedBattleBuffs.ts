import { isSkillTransferToNextTarget } from '@/lib/skills/isSkillTransferToNextTarget'
import type { ActiveBattleBuff } from '@/types/battle/activeBattleBuff'
import type { Skill } from '@/types/skills/skill'

/** Drops monster debuffs that do not transfer; transferable debuffs stay for the next target. */
export function dropNonTransferableMonsterTargetedBattleBuffs(
  buffs: ActiveBattleBuff[],
  skillsById: Record<string, Skill>,
): void {
  for (let index = buffs.length - 1; index >= 0; index -= 1) {
    const buff = buffs[index]
    if (
      buff?.target === 'monster' &&
      !isSkillTransferToNextTarget(skillsById[buff.skillId])
    ) {
      buffs.splice(index, 1)
    }
  }
}
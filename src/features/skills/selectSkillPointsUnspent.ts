import { getStarterSkillPointBonus } from '@/features/skills/getStarterSkillPointBonus'
import { getSkillPointsUnspent } from '@/lib/skills/getSkillPointsUnspent'
import type { Character } from '@/types/character/character'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export function selectSkillPointsUnspent(state: {
  character: { character: Character }
  skills: { skillTreeRanks: SkillTreeRanks }
}): number {
  return getSkillPointsUnspent(
    state.character.character.level,
    state.skills.skillTreeRanks,
    getStarterSkillPointBonus(),
  )
}

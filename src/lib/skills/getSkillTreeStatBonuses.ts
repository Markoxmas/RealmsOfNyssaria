import { addCharacterStatBonusesToTotals } from '@/lib/character/addCharacterStatBonusesToTotals'
import { createEmptyCharacterBonusStatTotals } from '@/lib/character/createEmptyCharacterBonusStatTotals'
import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'
import type { CharacterBonusStatTotals } from '@/types/character/characterBonusStatTotals'
import type { CharacterStatBonus } from '@/types/character/characterStatBonus'
import type { SkillTree } from '@/types/skills/skillTree'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

function scaleStatBonuses(bonuses: CharacterStatBonus[], ranks: number): CharacterStatBonus[] {
  return bonuses.map((bonus) => ({
    stat: bonus.stat,
    value: bonus.value * ranks,
  }))
}

/** Sums per-rank stat-bonus node values for the ranks currently spent. */
export function getSkillTreeStatBonuses(
  trees: readonly SkillTree[],
  ranks: SkillTreeRanks,
): CharacterBonusStatTotals {
  const totals = createEmptyCharacterBonusStatTotals()

  for (const tree of trees) {
    for (const node of tree.nodes) {
      if (node.type !== 'stat-bonus') {
        continue
      }

      const spentRanks = getSkillTreeNodeRank(ranks, node.id)
      if (spentRanks < 1) {
        continue
      }

      addCharacterStatBonusesToTotals(totals, scaleStatBonuses(node.statBonuses, spentRanks))
    }
  }

  return totals
}

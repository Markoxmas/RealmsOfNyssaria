import { starterMageCombatReadyEnabled } from '@/app/starterMageCombatReadyEnabled'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { ConsumableLoadout } from '@/types/skills/consumableLoadout'
import type { SkillLoadout } from '@/types/skills/skillLoadout'
import type { SkillTreeRanks } from '@/types/skills/skillTreeRanks'

export type InitialSkillsState = {
  loadout: SkillLoadout
  consumableLoadout: ConsumableLoadout
  skillTreeRanks: SkillTreeRanks
}

const darkMageArcaneBoltNodeId = 'warrior-arcane-bolt'

/** Fresh skills slice state; mage testing preset when {@link starterMageCombatReadyEnabled}. */
export function createInitialSkillsState(): InitialSkillsState {
  if (!starterMageCombatReadyEnabled) {
    return {
      loadout: createEmptySkillLoadout(),
      consumableLoadout: createDefaultConsumableLoadout(),
      skillTreeRanks: {},
    }
  }

  const loadout = createEmptySkillLoadout()
  loadout[0] = 'arcane-bolt'

  return {
    loadout,
    consumableLoadout: createDefaultConsumableLoadout(),
    skillTreeRanks: {
      [darkMageArcaneBoltNodeId]: 1,
    },
  }
}
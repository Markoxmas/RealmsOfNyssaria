import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'
import type { AppDispatch } from '@/app/appThunk'
import { combatQueueListener } from '@/app/combatQueueListener'
import { rootReducer } from '@/app/rootReducer'
import { recalculateCharacterCombatStatsFromStore } from '@/features/character/recalculateCharacterCombatStatsFromStore'
import { skillTreeNodeLearned } from '@/features/skills/skillsSlice'
import { getStarterSkillPointBonus } from '@/features/skills/getStarterSkillPointBonus'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'

const starterBonus = getStarterSkillPointBonus()

function createStatsTestStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(combatQueueListener.middleware),
  })
}

async function waitForListener() {
  await new Promise((resolve) => {
    setTimeout(resolve, 0)
  })
}

describe('recalculateCharacterCombatStatsFromStore', () => {
  it('applies skill-tree stat bonuses to the character', () => {
    const store = createStatsTestStore()
    store.dispatch(
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 6,
        bonusSkillPoints: starterBonus,
      }),
    )
    store.dispatch(
      skillTreeNodeLearned({
        nodeId: 'warrior-critical-power',
        characterLevel: 6,
        bonusSkillPoints: starterBonus,
      }),
    )
    store.dispatch(
      skillTreeNodeLearned({
        nodeId: 'warrior-critical-power',
        characterLevel: 6,
        bonusSkillPoints: starterBonus,
      }),
    )

    ;(store.dispatch as AppDispatch)(recalculateCharacterCombatStatsFromStore())

    const character = store.getState().character.character
    const initial = createInitialCharacter()
    expect(character.critRate).toBeCloseTo(initial.baseCritRate + 0.2)
    expect(character.critDamage).toBeCloseTo(initial.baseCritDamage + 0.4)
  })

  it('updates character crit stats after a stat-bonus talent is learned', async () => {
    const store = createStatsTestStore()
    store.dispatch(
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 2,
        bonusSkillPoints: starterBonus,
      }),
    )
    store.dispatch(
      skillTreeNodeLearned({
        nodeId: 'warrior-critical-power',
        characterLevel: 2,
        bonusSkillPoints: starterBonus,
      }),
    )

    await waitForListener()

    const character = store.getState().character.character
    const initial = createInitialCharacter()
    expect(character.critRate).toBeCloseTo(initial.baseCritRate + 0.1)
    expect(character.critDamage).toBeCloseTo(initial.baseCritDamage + 0.2)
  })
})

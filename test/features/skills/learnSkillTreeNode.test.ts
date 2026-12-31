import { describe, expect, it } from 'vitest'
import { learnSkillTreeNode } from '@/features/skills/learnSkillTreeNode'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { createAppTestStore, runAppThunkOnStore } from '../../helpers/createAppTestStore'

const emptySkillTreeSkillsState = {
  loadout: createEmptySkillLoadout(),
  consumableLoadout: createDefaultConsumableLoadout(),
  skillTreeRanks: {},
}

describe('learnSkillTreeNode', () => {
  it('does not learn a node before a subclass is chosen', () => {
    const store = createAppTestStore({
      character: {
        character: {
          ...createInitialCharacter(),
          subclassId: null,
        },
      },
      skills: emptySkillTreeSkillsState,
    })

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-arcane-bolt'))

    expect(store.getState().skills.skillTreeRanks['warrior-arcane-bolt']).toBeUndefined()
  })

  it('learns a root node for the character subclass', () => {
    const store = createAppTestStore({
      skills: emptySkillTreeSkillsState,
    })

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-arcane-bolt'))

    expect(store.getState().skills.skillTreeRanks['warrior-arcane-bolt']).toBe(1)
  })

  it('does not learn a row-2 node before the root', () => {
    const store = createAppTestStore({
      skills: emptySkillTreeSkillsState,
    })

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-crushing-blow'))

    expect(store.getState().skills.skillTreeRanks['warrior-crushing-blow']).toBeUndefined()
  })

  it('does not learn a child node before its parent', () => {
    const store = createAppTestStore({
      skills: emptySkillTreeSkillsState,
    })

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-venom-cut'))

    expect(store.getState().skills.skillTreeRanks['warrior-venom-cut']).toBeUndefined()
  })

  it('does not learn a node from another subclass tree', () => {
    const store = createAppTestStore()

    runAppThunkOnStore(store, learnSkillTreeNode('elemental-mage-fireball'))

    expect(store.getState().skills.skillTreeRanks['elemental-mage-fireball']).toBeUndefined()
  })
})
import { describe, expect, it } from 'vitest'
import { subclassChosen } from '@/features/character/subclassChosen'
import { learnSkillTreeNode } from '@/features/skills/learnSkillTreeNode'
import { createAppTestStore, runAppThunkOnStore } from '../../helpers/createAppTestStore'

describe('learnSkillTreeNode', () => {
  it('does not learn a node before a subclass is chosen', () => {
    const store = createAppTestStore()

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-crushing-blow'))

    expect(store.getState().skills.skillTreeRanks['warrior-crushing-blow']).toBeUndefined()
  })

  it('learns a root node for the character subclass', () => {
    const store = createAppTestStore()
    store.dispatch(subclassChosen('dark-mage'))

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-crushing-blow'))

    expect(store.getState().skills.skillTreeRanks['warrior-crushing-blow']).toBe(1)
  })

  it('does not learn a child node before its parent', () => {
    const store = createAppTestStore()
    store.dispatch(subclassChosen('dark-mage'))

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-arcane-bolt'))

    expect(store.getState().skills.skillTreeRanks['warrior-arcane-bolt']).toBeUndefined()
  })

  it('does not learn a node from another subclass tree', () => {
    const store = createAppTestStore()
    store.dispatch(subclassChosen('dark-mage'))

    runAppThunkOnStore(store, learnSkillTreeNode('elemental-mage-fireball'))

    expect(store.getState().skills.skillTreeRanks['elemental-mage-fireball']).toBeUndefined()
  })
})

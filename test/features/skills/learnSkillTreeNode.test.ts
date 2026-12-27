import { describe, expect, it } from 'vitest'
import { learnSkillTreeNode } from '@/features/skills/learnSkillTreeNode'
import { createAppTestStore, runAppThunkOnStore } from '../../helpers/createAppTestStore'

describe('learnSkillTreeNode', () => {
  it('learns a root node for the character class', () => {
    const store = createAppTestStore()

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-crushing-blow'))

    expect(store.getState().skills.skillTreeRanks['warrior-crushing-blow']).toBe(1)
  })

  it('does not learn a child node before its parent', () => {
    const store = createAppTestStore()

    runAppThunkOnStore(store, learnSkillTreeNode('warrior-arcane-bolt'))

    expect(store.getState().skills.skillTreeRanks['warrior-arcane-bolt']).toBeUndefined()
  })
})

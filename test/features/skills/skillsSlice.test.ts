import { describe, expect, it } from 'vitest'
import skillsReducer, {
  skillLoadoutDropped,
  skillTreeNodeLearned,
} from '@/features/skills/skillsSlice'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'

describe('skillsSlice', () => {
  it('stores loadout changes from drag events for learned skills', () => {
    const learned = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 1,
      }),
    )
    const withArcaneParent = skillsReducer(
      learned,
      skillTreeNodeLearned({
        nodeId: 'warrior-arcane-bolt',
        characterLevel: 2,
      }),
    )

    const state = skillsReducer(
      withArcaneParent,
      skillLoadoutDropped({
        drag: { source: 'catalog', skillId: 'arcane-bolt' },
        target: { kind: 'bar' },
      }),
    )

    expect(state.loadout[0]).toBe('arcane-bolt')
  })

  it('ignores catalog drops for skills that are not learned', () => {
    const state = skillsReducer(
      undefined,
      skillLoadoutDropped({
        drag: { source: 'catalog', skillId: 'arcane-bolt' },
        target: { kind: 'bar' },
      }),
    )

    expect(state.loadout).toEqual(createEmptySkillLoadout())
  })

  it('learns a root skill tree node when a point is available', () => {
    const state = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 1,
      }),
    )

    expect(state.skillTreeRanks['warrior-crushing-blow']).toBe(1)
  })

  it('rejects a child node until its parent is learned', () => {
    const state = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-venom-cut',
        characterLevel: 1,
      }),
    )

    expect(state.skillTreeRanks['warrior-venom-cut']).toBeUndefined()
  })

  it('rejects learning when no skill points remain', () => {
    const learned = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 1,
      }),
    )

    const state = skillsReducer(
      learned,
      skillTreeNodeLearned({
        nodeId: 'warrior-arcane-bolt',
        characterLevel: 1,
      }),
    )

    expect(state.skillTreeRanks['warrior-arcane-bolt']).toBeUndefined()
  })
})

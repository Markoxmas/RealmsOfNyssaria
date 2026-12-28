import { describe, expect, it } from 'vitest'
import skillsReducer, {
  consumableLoadoutSlotCleared,
  consumableLoadoutSlotEquipped,
  skillLoadoutDropped,
  skillTreeNodeLearned,
} from '@/features/skills/skillsSlice'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'

describe('skillsSlice', () => {
  it('starts with default consumable loadout', () => {
    const state = skillsReducer(undefined, { type: 'init' })

    expect(state.consumableLoadout).toEqual(createDefaultConsumableLoadout())
  })

  it('equips and clears consumable loadout slots', () => {
    const equipped = skillsReducer(
      undefined,
      consumableLoadoutSlotEquipped({ slotIndex: 2, itemId: 'mana-draught' }),
    )
    expect(equipped.consumableLoadout[2]).toBe('mana-draught')

    const cleared = skillsReducer(
      equipped,
      consumableLoadoutSlotCleared({ slotIndex: 2 }),
    )
    expect(cleared.consumableLoadout[2]).toBe(null)
  })

  it('ignores equipping non-consumable item ids', () => {
    const state = skillsReducer(
      undefined,
      consumableLoadoutSlotEquipped({ slotIndex: 0, itemId: 'helmet' }),
    )

    expect(state.consumableLoadout[0]).toBe('food-hearty-meal')
  })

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

  it('replaces the equipped base skill when an upgrade node is learned', () => {
    const withBase = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 2,
      }),
    )
    const withArcane = skillsReducer(
      withBase,
      skillTreeNodeLearned({
        nodeId: 'warrior-arcane-bolt',
        characterLevel: 2,
      }),
    )
    const withBlizzard = skillsReducer(
      withArcane,
      skillTreeNodeLearned({
        nodeId: 'warrior-blizzard',
        characterLevel: 3,
      }),
    )
    const equipped = skillsReducer(
      withBlizzard,
      skillLoadoutDropped({
        drag: { source: 'catalog', skillId: 'arcane-bolt' },
        target: { kind: 'bar' },
      }),
    )

    const state = skillsReducer(
      equipped,
      skillTreeNodeLearned({
        nodeId: 'warrior-arcane-bolt-ignite',
        characterLevel: 4,
      }),
    )

    expect(state.skillTreeRanks['warrior-arcane-bolt-ignite']).toBe(1)
    expect(state.loadout[0]).toBe('arcane-bolt-ignite')
  })

  it('spends additional points on a multi-rank stat-bonus node', () => {
    const withRoot = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 6,
      }),
    )
    const withFirstRank = skillsReducer(
      withRoot,
      skillTreeNodeLearned({
        nodeId: 'warrior-critical-power',
        characterLevel: 6,
      }),
    )
    const state = skillsReducer(
      withFirstRank,
      skillTreeNodeLearned({
        nodeId: 'warrior-critical-power',
        characterLevel: 6,
      }),
    )

    expect(state.skillTreeRanks['warrior-critical-power']).toBe(2)
  })

  it('rejects a sixth rank on the five-rank stat-bonus node', () => {
    let state = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 10,
      }),
    )

    for (let rank = 0; rank < 6; rank += 1) {
      state = skillsReducer(
        state,
        skillTreeNodeLearned({
          nodeId: 'warrior-critical-power',
          characterLevel: 10,
        }),
      )
    }

    expect(state.skillTreeRanks['warrior-critical-power']).toBe(5)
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

import { describe, expect, it } from 'vitest'
import skillsReducer, {
  consumableLoadoutSlotCleared,
  consumableLoadoutSlotEquipped,
  skillLoadoutDropped,
  skillTreeNodeLearned,
} from '@/features/skills/skillsSlice'
import { getStarterSkillPointBonus } from '@/features/skills/getStarterSkillPointBonus'
import { createDefaultConsumableLoadout } from '@/lib/skills/createDefaultConsumableLoadout'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'

const starterBonus = getStarterSkillPointBonus()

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
    const withCrushing = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-crushing-blow',
        characterLevel: 1,
        bonusSkillPoints: starterBonus,
      }),
    )

    const state = skillsReducer(
      withCrushing,
      skillLoadoutDropped({
        drag: { source: 'catalog', skillId: 'crushing-blow' },
        target: { kind: 'slot', slotIndex: 1 },
      }),
    )

    expect(state.loadout[1]).toBe('crushing-blow')
  })

  it('ignores catalog drops for skills that are not learned', () => {
    const before = skillsReducer(undefined, { type: 'init' })

    const state = skillsReducer(
      before,
      skillLoadoutDropped({
        drag: { source: 'catalog', skillId: 'ignite' },
        target: { kind: 'slot', slotIndex: 1 },
      }),
    )

    expect(state.loadout[1]).toBe(null)
  })

  it('learns a root skill tree node when a point is available', () => {
    const state = skillsReducer(undefined, { type: 'init' })

    expect(state.skillTreeRanks['warrior-arcane-bolt']).toBe(1)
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
    const withBlizzard = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-blizzard',
        characterLevel: 3,
        bonusSkillPoints: starterBonus,
      }),
    )

    const state = skillsReducer(
      withBlizzard,
      skillTreeNodeLearned({
        nodeId: 'warrior-arcane-bolt-ignite',
        characterLevel: 4,
        bonusSkillPoints: starterBonus,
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
        bonusSkillPoints: starterBonus,
      }),
    )
    const withFirstRank = skillsReducer(
      withRoot,
      skillTreeNodeLearned({
        nodeId: 'warrior-critical-power',
        characterLevel: 6,
        bonusSkillPoints: starterBonus,
      }),
    )
    const state = skillsReducer(
      withFirstRank,
      skillTreeNodeLearned({
        nodeId: 'warrior-critical-power',
        characterLevel: 6,
        bonusSkillPoints: starterBonus,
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
        bonusSkillPoints: starterBonus,
      }),
    )

    for (let rank = 0; rank < 6; rank += 1) {
      state = skillsReducer(
        state,
        skillTreeNodeLearned({
          nodeId: 'warrior-critical-power',
          characterLevel: 10,
          bonusSkillPoints: starterBonus,
        }),
      )
    }

    expect(state.skillTreeRanks['warrior-critical-power']).toBe(5)
  })

  it('rejects learning when no skill points remain', () => {
    const state = skillsReducer(
      undefined,
      skillTreeNodeLearned({
        nodeId: 'warrior-venom-cut',
        characterLevel: 1,
        bonusSkillPoints: 0,
      }),
    )

    expect(state.skillTreeRanks['warrior-venom-cut']).toBeUndefined()
  })
})

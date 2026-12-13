import { describe, expect, it } from 'vitest'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { canCreateQuestAssignmentTask } from '@/lib/quests/canCreateQuestAssignmentTask'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'

const baseArgs = {
  entry: undefined,
  slots: [testInventorySlot('sand-ore', 10)] as InventorySlot[],
  professionLevels: { woodcutting: 1, mining: 1, smithing: 1 },
  characterHp: 100,
}

describe('canCreateQuestAssignmentTask', () => {
  it('returns false when assignment is already complete', () => {
    const assignment = defaultQuestsById['timber-for-the-jetty'].assignments[0]

    expect(
      canCreateQuestAssignmentTask({
        ...baseArgs,
        assignment,
        slots: [testInventorySlot('palm-log', 25)],
      }),
    ).toBe(false)
  })

  it('allows gather tasks when profession level meets item requirement', () => {
    const assignment = defaultQuestsById['timber-for-the-jetty'].assignments[0]

    expect(canCreateQuestAssignmentTask({ ...baseArgs, assignment })).toBe(true)
  })

  it('allows craft tasks when materials and profession level suffice', () => {
    const assignment = defaultQuestsById['forge-the-bars'].assignments[0]

    expect(canCreateQuestAssignmentTask({ ...baseArgs, assignment })).toBe(true)
  })

  it('blocks kill and collect tasks when character hp is zero', () => {
    const killAssignment = defaultQuestsById['pirate-trouble'].assignments[0]
    const collectAssignment = defaultQuestsById['monkey-tokens'].assignments[0]

    expect(
      canCreateQuestAssignmentTask({
        ...baseArgs,
        characterHp: 0,
        assignment: killAssignment,
      }),
    ).toBe(false)
    expect(
      canCreateQuestAssignmentTask({
        ...baseArgs,
        characterHp: 0,
        assignment: collectAssignment,
      }),
    ).toBe(false)
  })
})
import { describe, expect, it } from 'vitest'
import { getQuestAssignmentProgress } from '@/lib/quests/getQuestAssignmentProgress'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { QuestAssignment } from '@/types/quests/questAssignment'

describe('getQuestAssignmentProgress', () => {
  const slots: InventorySlot[] = [
    { itemId: 'palm-log', amount: 12 },
    { itemId: 'sand-bar', amount: 3 },
  ]

  it('reads kill progress from quest entry kills map', () => {
    const assignment: QuestAssignment = {
      type: 'kill',
      description: 'Kill pirates',
      targetId: 'pirate',
      amount: 10,
    }

    expect(
      getQuestAssignmentProgress({
        assignment,
        entry: { status: 'active', killsByTargetId: { pirate: 4 } },
        slots,
      }),
    ).toBe(4)
  })

  it('counts gather and collect progress from inventory slots', () => {
    expect(
      getQuestAssignmentProgress({
        assignment: {
          type: 'gather',
          description: 'Gather logs',
          targetId: 'palm-log',
          amount: 20,
        },
        slots,
      }),
    ).toBe(12)
  })

  it('counts craft progress from crafted output item in inventory', () => {
    expect(
      getQuestAssignmentProgress({
        assignment: {
          type: 'craft',
          description: 'Craft bars',
          targetId: 'sand-bar',
          amount: 5,
        },
        slots,
      }),
    ).toBe(3)
  })
})

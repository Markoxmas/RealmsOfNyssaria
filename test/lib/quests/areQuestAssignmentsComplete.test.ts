import { describe, expect, it } from 'vitest'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { areQuestAssignmentsComplete } from '@/lib/quests/areQuestAssignmentsComplete'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('areQuestAssignmentsComplete', () => {
  it('returns true when every assignment meets its amount', () => {
    const quest = defaultQuestsById['timber-for-the-jetty']
    const slots: InventorySlot[] = [testInventorySlot('palm-log', 25)]

    expect(areQuestAssignmentsComplete({ quest, entry: undefined, slots })).toBe(true)
  })

  it('returns false when any assignment is short', () => {
    const quest = defaultQuestsById['timber-for-the-jetty']
    const slots: InventorySlot[] = [testInventorySlot('palm-log', 5)]

    expect(areQuestAssignmentsComplete({ quest, entry: undefined, slots })).toBe(false)
  })
})
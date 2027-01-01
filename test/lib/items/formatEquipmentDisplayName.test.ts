import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { formatEquipmentDisplayName } from '@/lib/items/formatEquipmentDisplayName'
import { testEquipmentInstance } from '../../helpers/inventoryTestFixtures'

describe('formatEquipmentDisplayName', () => {
  it('appends fusion progress when the template supports fusion', () => {
    const item = testEquipmentInstance('crystal-blade', {})

    expect(formatEquipmentDisplayName(item, defaultItemsById)).toBe('Crystal Blade (0/4)')
  })

  it('uses the runtime fusion level in the suffix', () => {
    const item = testEquipmentInstance('crystal-blade', { fusionLevel: 2 })

    expect(formatEquipmentDisplayName(item, defaultItemsById)).toBe('Crystal Blade (2/4)')
  })

  it('returns the plain name when fusion is not configured', () => {
    const item = testEquipmentInstance('helmet', {})

    expect(formatEquipmentDisplayName(item, defaultItemsById)).toBe('Helmet')
  })
})
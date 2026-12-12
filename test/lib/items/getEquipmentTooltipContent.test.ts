import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEquipmentTooltipContent } from '@/lib/items/getEquipmentTooltipContent'

describe('getEquipmentTooltipContent', () => {
  it('builds stats and restriction lines for equipment', () => {
    const helmet = defaultItemsById.helmet
    expect(helmet?.type).toBe('equipment')

    const content = getEquipmentTooltipContent(helmet, {
      classId: 'warrior',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.name).toBe('Helmet')
    expect(content?.stats.length).toBeGreaterThan(0)
    expect(content?.classRestriction?.met).toBe(true)
    expect(content?.levelRestriction?.met).toBe(true)
    expect(content?.gemSlotLines).toEqual(['+5 STR'])
  })

  it('shows gem stat bonuses for socketed gems on equipment', () => {
    const chest = defaultItemsById.chest
    expect(chest?.type).toBe('equipment')

    const itemWithGems = {
      ...chest,
      gems: ['garnet-of-strength', 'sapphire-of-focus'],
    }

    const content = getEquipmentTooltipContent(itemWithGems, {
      classId: 'warrior',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.gemSlotLines).toEqual(['+5 STR', '+11% Critical Damage', '<empty>'])
  })

  it('shows enchantment stat lines on equipment after restrictions', () => {
    const sword = defaultItemsById.sword
    expect(sword?.type).toBe('equipment')

    const content = getEquipmentTooltipContent(sword, {
      classId: 'warrior',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.enchantmentStatLines).toEqual(['+8 ATK', '+3% Crit Rate'])
  })

  it('shows gem stat bonus on hover content', () => {
    const gem = defaultItemsById['garnet-of-strength']
    expect(gem?.type).toBe('gem')

    const content = getEquipmentTooltipContent(gem, {
      classId: 'warrior',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.tierLabel).toBe('Gem')
    expect(content?.stats).toEqual(['+5 STR'])
  })

  it('shows enchantment stats and valid equipment', () => {
    const enchantment = defaultItemsById['savage-edge']
    expect(enchantment?.type).toBe('enchantment')

    const content = getEquipmentTooltipContent(enchantment, {
      classId: 'warrior',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.stats).toContain('+8 ATK')
    expect(content?.infoLines?.[0]).toContain('mainHand')
  })

  it('returns minimal content for non-equipment items', () => {
    const palmLog = defaultItemsById['palm-log']
    const content = getEquipmentTooltipContent(palmLog, {
      classId: 'warrior',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content).toEqual({
      name: 'Palm Log',
      rarity: 'common',
      stats: [],
    })
  })
})

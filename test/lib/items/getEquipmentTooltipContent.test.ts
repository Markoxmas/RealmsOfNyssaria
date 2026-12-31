import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEquipmentTooltipContent } from '@/lib/items/getEquipmentTooltipContent'
import { testWornItem } from '../../helpers/inventoryTestFixtures'

describe('getEquipmentTooltipContent', () => {
  it('builds stats and restriction lines for equipment', () => {
    const helmet = defaultItemsById.helmet
    expect(helmet?.type).toBe('equipment')

    const content = getEquipmentTooltipContent(helmet, {
      classId: 'mage',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.name).toBe('Helmet')
    expect(content?.stats.length).toBeGreaterThan(0)
    expect(content?.classRestriction?.met).toBe(true)
    expect(content?.levelRestriction?.met).toBe(true)
    expect(content?.gemSlotLines?.map((line) => line.text)).toEqual(['+5 STR'])
  })

  it('shows gem stat bonuses for socketed gems on equipment', () => {
    const chest = defaultItemsById.chest
    expect(chest?.type).toBe('equipment')

    const itemWithGems = {
      ...chest,
      gems: ['garnet-of-strength', 'sapphire-of-focus'],
    }

    const content = getEquipmentTooltipContent(itemWithGems, {
      classId: 'mage',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.gemSlotLines?.map((line) => line.text)).toEqual([
      '+5 STR',
      '+55 Ferocity',
      '<empty>',
    ])
  })

  it('shows enchantment stat lines on equipment after restrictions', () => {
    const sword = defaultItemsById.sword
    expect(sword?.type).toBe('equipment')

    const content = getEquipmentTooltipContent(sword, {
      classId: 'mage',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.enchantmentStatLines?.map((line) => line.text)).toEqual([
      '+8 ATK',
      '+150 Precision',
    ])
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
    expect(content?.stats.map((line) => line.text)).toEqual(['+5 STR'])
  })

  it('shows enchantment stats and valid equipment', () => {
    const enchantment = defaultItemsById['savage-edge']
    expect(enchantment?.type).toBe('enchantment')

    const content = getEquipmentTooltipContent(enchantment, {
      classId: 'warrior',
      level: 1,
      itemsById: defaultItemsById,
    })

    expect(content?.stats.map((line) => line.text)).toContain('+8 ATK')
    expect(content?.infoLines?.[0]).toContain('mainHand')
  })

  it('appends slot-local equip deltas only on item stat lines', () => {
    const content = getEquipmentTooltipContent(testWornItem('ironskin-chest'), {
      classId: 'mage',
      level: 1,
      itemsById: defaultItemsById,
      equipCompare: {
        equippedItem: testWornItem('spellweave-chest'),
      },
    })

    const staLine = content?.stats.find(
      (line) => line.text.startsWith('+') && line.text.endsWith(' STA'),
    )
    expect(staLine?.deltaDirection).toBe('up')
    expect(staLine?.deltaText).toMatch(/^\(\+\d+\)$/)
    expect(content?.stats.some((line) => line.text.startsWith('Max HP'))).toBe(false)
    expect(content?.stats.some((line) => line.text.startsWith('ATK '))).toBe(false)
  })

  it('shows loss lines for stats the equipped item had but the candidate omits', () => {
    const content = getEquipmentTooltipContent(testWornItem('boots'), {
      classId: 'mage',
      level: 1,
      itemsById: defaultItemsById,
      equipCompare: {
        equippedItem: testWornItem('swift-treads'),
      },
    })

    const hasteLoss = content?.stats.find((line) => line.text === '+0 Haste')
    expect(hasteLoss?.deltaDirection).toBe('down')
    expect(hasteLoss?.deltaText).toBe('(-90)')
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

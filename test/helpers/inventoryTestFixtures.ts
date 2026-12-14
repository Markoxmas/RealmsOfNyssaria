import { defaultItemsById } from '@/config/default/loaders/items'
import { cloneItem } from '@/lib/items/cloneItem'
import { instantiateItemFromTemplate } from '@/lib/items/instantiateItemFromTemplate'
import type { EquipmentFilledSlot } from '@/types/character/equipmentFilledSlot'
import type { InventoryFilledSlot } from '@/types/inventory/inventoryFilledSlot'
import type { EquipmentItem, Item } from '@/types/items/item'
import type { WornItem } from '@/types/items/wornItem'

export function testItem(templateId: string): Item {
  const item = instantiateItemFromTemplate(templateId, defaultItemsById)
  if (!item) {
    throw new Error(`Unknown test item template: ${templateId}`)
  }

  return item
}

export function testInventorySlot(templateId: string, amount = 1): InventoryFilledSlot {
  return {
    item: testItem(templateId),
    amount,
  }
}

export function testEquippedSlot(templateId: string): EquipmentFilledSlot {
  const item = testWornItem(templateId)
  return { item }
}

export function testWornItem(templateId: string): WornItem {
  const item = testItem(templateId)
  if (item.type !== 'equipment') {
    throw new Error(`Expected equipment template: ${templateId}`)
  }

  return item
}

export function testEquipmentInstance(
  templateId: string,
  overrides: Partial<Omit<EquipmentItem, 'type'>>,
): EquipmentItem {
  const base = testItem(templateId)
  if (base.type !== 'equipment') {
    throw new Error(`Expected equipment template: ${templateId}`)
  }

  return cloneItem({
    ...base,
    ...overrides,
    gems: overrides.gems ? [...overrides.gems] : [...base.gems],
    bonuses: overrides.bonuses ? overrides.bonuses.map((bonus) => ({ ...bonus })) : [...base.bonuses],
  }) as EquipmentItem
}
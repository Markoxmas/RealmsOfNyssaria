import type { EquipmentItem, Item } from '@/types/items/item'

/** Maximum fusion levels from the equipment template, or undefined when the piece cannot fuse. */
export function getEquipmentFusionCap(
  equipmentItemId: string,
  itemsById: Record<string, Item>,
): number | undefined {
  const template = itemsById[equipmentItemId]
  if (template?.type !== 'equipment' || template.fusion === undefined) {
    return undefined
  }

  return template.fusion
}

export function getEquipmentFusionLevel(item: EquipmentItem): number {
  return item.fusionLevel ?? 0
}

export function canFuseEquipment(item: EquipmentItem, itemsById: Record<string, Item>): boolean {
  const cap = getEquipmentFusionCap(item.id, itemsById)
  if (cap === undefined) {
    return false
  }

  return getEquipmentFusionLevel(item) < cap
}
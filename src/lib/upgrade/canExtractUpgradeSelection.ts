import type { EquipmentItem } from '@/types/items/item'
import type { UpgradeExtractSelection } from '@/types/upgrade/upgradeExtractSelection'

export function canExtractUpgradeSelection(
  item: EquipmentItem,
  selection: UpgradeExtractSelection | null,
): boolean {
  if (selection === null) {
    return false
  }

  if (selection.kind === 'gem') {
    return item.gems[selection.gemSlotIndex] !== undefined
  }

  return item.enchantment !== undefined
}
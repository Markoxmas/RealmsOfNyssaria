import type { ConsumableItem } from '@/types/items/item'

const resourceLabels: Record<ConsumableItem['resourceId'], string> = {
  hp: 'HP',
  mp: 'MP',
  rage: 'Rage',
  energy: 'Energy',
}

/** Tooltip line for how much a consumable restores. */
export function formatConsumableRestoreLine(item: ConsumableItem): string {
  return `Restores ${item.restoreAmount} ${resourceLabels[item.resourceId]}`
}
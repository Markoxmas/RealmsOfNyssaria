import type { ConsumableResourceId } from '@/types/items/consumableResourceId'

const consumableResourceIds: ReadonlySet<string> = new Set<ConsumableResourceId>([
  'hp',
  'mp',
  'rage',
  'energy',
])

export function isConsumableResourceId(value: unknown): value is ConsumableResourceId {
  return typeof value === 'string' && consumableResourceIds.has(value)
}
import type { ShopWeekday } from '@/types/shops/shopWeekday'

const shopWeekdays: readonly ShopWeekday[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
]

export function isShopWeekday(value: unknown): value is ShopWeekday {
  return typeof value === 'string' && (shopWeekdays as readonly string[]).includes(value)
}

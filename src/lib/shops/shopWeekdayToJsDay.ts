import type { ShopWeekday } from '@/types/shops/shopWeekday'

const jsDayByWeekday: Record<ShopWeekday, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
}

export function shopWeekdayToJsDay(weekday: ShopWeekday): number {
  return jsDayByWeekday[weekday]
}

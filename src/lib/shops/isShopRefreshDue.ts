import { getMostRecentMonthlyRefreshDate } from '@/lib/shops/getMostRecentMonthlyRefreshDate'
import { getMostRecentWeeklyRefreshDate } from '@/lib/shops/getMostRecentWeeklyRefreshDate'
import type { Shop } from '@/types/shops/shop'

/** True when stock should reroll for `today` given the last refresh date. */
export function isShopRefreshDue(args: {
  shop: Shop
  lastRefreshedOn: string | undefined
  today: string
}): boolean {
  if (!args.lastRefreshedOn) {
    return true
  }

  if (args.lastRefreshedOn >= args.today) {
    return false
  }

  if (args.shop.refresh === 'daily') {
    return true
  }

  if (args.shop.refresh === 'weekly') {
    const weekday = args.shop.refreshWeekday
    if (!weekday) {
      return true
    }
    const boundary = getMostRecentWeeklyRefreshDate(args.today, weekday)
    return boundary !== null && args.lastRefreshedOn < boundary
  }

  const boundary = getMostRecentMonthlyRefreshDate(args.today)
  return boundary !== null && args.lastRefreshedOn < boundary
}

import { formatLocalCalendarDate } from '@/lib/shops/formatLocalCalendarDate'
import { parseLocalCalendarDate } from '@/lib/shops/parseLocalCalendarDate'
import { shopWeekdayToJsDay } from '@/lib/shops/shopWeekdayToJsDay'
import type { ShopWeekday } from '@/types/shops/shopWeekday'

/** Most recent configured weekday on or before `today` (`YYYY-MM-DD`). */
export function getMostRecentWeeklyRefreshDate(
  today: string,
  weekday: ShopWeekday,
): string | null {
  const todayDate = parseLocalCalendarDate(today)
  if (!todayDate) {
    return null
  }

  const targetDay = shopWeekdayToJsDay(weekday)
  const delta = (todayDate.getDay() - targetDay + 7) % 7
  const refreshDate = new Date(todayDate)
  refreshDate.setDate(todayDate.getDate() - delta)
  return formatLocalCalendarDate(refreshDate)
}

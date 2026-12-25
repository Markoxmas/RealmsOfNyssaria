import { parseLocalCalendarDate } from '@/lib/shops/parseLocalCalendarDate'

/** First day of the month for `today` (`YYYY-MM-DD`). */
export function getMostRecentMonthlyRefreshDate(today: string): string | null {
  const todayDate = parseLocalCalendarDate(today)
  if (!todayDate) {
    return null
  }

  const year = todayDate.getFullYear()
  const month = String(todayDate.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}-01`
}

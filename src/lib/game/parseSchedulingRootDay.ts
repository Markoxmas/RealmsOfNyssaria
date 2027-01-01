const CALENDAR_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function parseSchedulingRootDay(value: unknown): { rootDay: string; rootDayMs: number } {
  if (typeof value !== 'string' || !CALENDAR_DATE_PATTERN.test(value)) {
    throw new Error('Game config scheduling.rootDay must be a calendar date string YYYY-MM-DD.')
  }

  const [yearText, monthText, dayText] = value.split('-')
  const year = Number(yearText)
  const month = Number(monthText)
  const day = Number(dayText)
  const rootDayMs = new Date(year, month - 1, day, 0, 0, 0, 0).getTime()

  if (Number.isNaN(rootDayMs)) {
    throw new Error(`Game config scheduling.rootDay "${value}" is not a valid date.`)
  }

  const normalized = new Date(rootDayMs)
  if (
    normalized.getFullYear() !== year ||
    normalized.getMonth() !== month - 1 ||
    normalized.getDate() !== day
  ) {
    throw new Error(`Game config scheduling.rootDay "${value}" is not a valid calendar date.`)
  }

  return { rootDay: value, rootDayMs }
}
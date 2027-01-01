/** Calendar anchor for interval grids (boss respawn, future scheduled content). */
export type GameSchedulingConfig = {
  /** Local calendar date `YYYY-MM-DD` (midnight local time). */
  rootDay: string
  /** Unix ms at local midnight on `rootDay`. */
  rootDayMs: number
}
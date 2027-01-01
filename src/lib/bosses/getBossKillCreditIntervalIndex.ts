/** Interval index for crediting a boss kill from when the fight **started**. */
export function getBossKillCreditIntervalIndex(
  fightStartedAtMs: number,
  rootDayMs: number,
  intervalMs: number,
): number {
  return Math.floor((fightStartedAtMs - rootDayMs) / intervalMs)
}
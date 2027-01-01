export function getBossIntervalStartMs(
  intervalIndex: number,
  rootDayMs: number,
  intervalMs: number,
): number {
  return rootDayMs + intervalIndex * intervalMs
}
/** Formats a 0-1 fraction as a percentage string, e.g. 0.3 → "30%". */
export function formatPercentStat(value: number): string {
  return `${Math.round(value * 100)}%`
}

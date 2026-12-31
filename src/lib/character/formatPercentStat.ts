/** Formats a 0-1 fraction as a percentage string with two decimal places, e.g. 0.3 → "30.00%". */
export function formatPercentStat(value: number): string {
  if (!Number.isFinite(value)) {
    return '0.00%'
  }
  return `${(value * 100).toFixed(2)}%`
}

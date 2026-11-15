/** Formats a drop rate in [0, 1] for display. */
export function formatDropRatePercent(dropRate: number): string {
  if (dropRate >= 1) {
    return '100%'
  }

  const percent = dropRate * 100
  return percent >= 10 ? `${Math.round(percent)}%` : `${percent.toFixed(1)}%`
}

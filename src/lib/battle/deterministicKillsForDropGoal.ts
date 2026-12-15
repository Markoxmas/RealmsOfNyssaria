/**
 * Deterministic collect-until kill count: e.g. 6 items at 3% drop rate → ceil(6 / 0.03) = 200 kills.
 */
export function deterministicKillsForDropGoal(itemAmount: number, dropRate: number): number {
  if (itemAmount <= 0) {
    return 0
  }

  if (dropRate <= 0) {
    return itemAmount * 50
  }

  return Math.ceil(itemAmount / dropRate)
}
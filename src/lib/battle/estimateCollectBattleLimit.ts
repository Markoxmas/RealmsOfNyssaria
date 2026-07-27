/** Upper bound on fights when simulating collect-until tasks. */
export function estimateCollectBattleLimit(collectAmount: number, dropRate: number): number {
  if (collectAmount <= 0) {
    return 0
  }

  if (dropRate <= 0) {
    return Math.max(collectAmount * 50, 100)
  }

  const expected = Math.ceil(collectAmount / dropRate)
  return Math.max(expected * 5, collectAmount * 3, 20)
}

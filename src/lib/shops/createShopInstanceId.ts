/** Stable runtime key for a shop placed on one map tile. */
export function createShopInstanceId(partId: string, row: number, col: number): string {
  return `${partId}:${row}:${col}`
}

/** Valid item tier: non-negative integer (0, 1, 2, ...). */
export function isItemTier(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

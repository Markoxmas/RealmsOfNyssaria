/** Optional item attribute: omitted, or a non-negative integer. */
export function isOptionalAttributeStat(value: unknown): boolean {
  return (
    value === undefined ||
    (typeof value === 'number' && Number.isInteger(value) && value >= 0)
  )
}

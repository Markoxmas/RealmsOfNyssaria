/** Parses `[rows, columns]` with positive integer dimensions. */
export function parseShopSlotGrid(value: unknown): [number, number] | null {
  if (!Array.isArray(value) || value.length !== 2) {
    return null
  }

  const [rows, columns] = value
  if (
    typeof rows !== 'number' ||
    typeof columns !== 'number' ||
    !Number.isInteger(rows) ||
    !Number.isInteger(columns) ||
    rows <= 0 ||
    columns <= 0
  ) {
    return null
  }

  return [rows, columns]
}

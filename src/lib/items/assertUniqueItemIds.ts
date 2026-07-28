/** Throws when the given ids are not unique. */
export function assertUniqueItemIds(ids: string[], label: string): void {
  if (new Set(ids).size !== ids.length) {
    throw new Error(`${label} item ids must be unique.`)
  }
}

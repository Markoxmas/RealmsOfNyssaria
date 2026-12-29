/** Keeps only known mount ids; deduplicates while preserving first-seen order. */
export function sanitizeOwnedMountIds(
  ownedMountIds: unknown,
  knownMountIds: ReadonlySet<string>,
): string[] {
  if (!Array.isArray(ownedMountIds)) {
    return []
  }

  const seen = new Set<string>()
  const result: string[] = []

  for (const entry of ownedMountIds) {
    if (typeof entry !== 'string' || entry.length === 0 || !knownMountIds.has(entry) || seen.has(entry)) {
      continue
    }

    seen.add(entry)
    result.push(entry)
  }

  return result
}
export function sanitizeOwnedPetIds(ownedPetIds: unknown, knownPetIds: Set<string>): string[] {
  if (!Array.isArray(ownedPetIds)) {
    return []
  }

  const seen = new Set<string>()
  const next: string[] = []

  for (const id of ownedPetIds) {
    if (typeof id !== 'string' || id.length === 0 || !knownPetIds.has(id) || seen.has(id)) {
      continue
    }

    seen.add(id)
    next.push(id)
  }

  return next
}
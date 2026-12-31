function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Parses `requirements: [...]` or a single legacy entry from the criteria object. */
export function parseRequirementList<T>(
  criteria: Record<string, unknown>,
  achievementId: string,
  parseEntry: (entry: unknown, index: number) => T,
  legacySingle?: T,
): T[] {
  const rawRequirements = criteria.requirements

  if (rawRequirements !== undefined) {
    if (!Array.isArray(rawRequirements) || rawRequirements.length === 0) {
      throw new Error(`Achievement "${achievementId}" requirements must be a non-empty array.`)
    }

    return rawRequirements.map((entry, index) => parseEntry(entry, index))
  }

  if (legacySingle !== undefined) {
    return [legacySingle]
  }

  throw new Error(`Achievement "${achievementId}" must define requirements or legacy single fields.`)
}

export function readCriteriaRecord(raw: unknown, achievementId: string): Record<string, unknown> {
  if (!isPlainObject(raw)) {
    throw new Error(`Achievement "${achievementId}" has invalid criteria.`)
  }

  return raw
}
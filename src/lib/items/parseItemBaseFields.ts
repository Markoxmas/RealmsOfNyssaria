type ItemBaseFields = {
  id: string
  name: string
  icon: string
  maxStack?: number
}

/** Validates shared item fields. Returns the fields or null. */
export function parseItemBaseFields(value: unknown): ItemBaseFields | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const item = value as Record<string, unknown>
  const hasValidMaxStack =
    item.maxStack === undefined ||
    (typeof item.maxStack === 'number' && Number.isInteger(item.maxStack) && item.maxStack > 0)

  if (
    typeof item.id !== 'string' ||
    item.id.length === 0 ||
    typeof item.name !== 'string' ||
    item.name.length === 0 ||
    typeof item.icon !== 'string' ||
    item.icon.length === 0 ||
    !hasValidMaxStack
  ) {
    return null
  }

  return {
    id: item.id,
    name: item.name,
    icon: item.icon,
    ...(item.maxStack !== undefined ? { maxStack: item.maxStack as number } : {}),
  }
}

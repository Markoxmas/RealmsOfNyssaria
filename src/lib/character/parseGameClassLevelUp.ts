import type { GameClassLevelUp } from '@/types/character/gameClassLevelUp'

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

export function parseGameClassLevelUp(value: unknown): GameClassLevelUp | null {
  if (typeof value !== 'object' || value === null) {
    return null
  }

  const record = value as Record<string, unknown>
  if (
    !isPositiveInteger(record.primaryAttributeGrowth) ||
    !isPositiveInteger(record.secondaryAttributeGrowth)
  ) {
    return null
  }

  return {
    primaryAttributeGrowth: record.primaryAttributeGrowth,
    secondaryAttributeGrowth: record.secondaryAttributeGrowth,
  }
}
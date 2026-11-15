export function isFiniteStatBonusValue(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}
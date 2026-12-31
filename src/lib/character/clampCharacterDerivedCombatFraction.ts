/** Hardcoded caps for rating-derived and bonus combat fractions (not in YAML). */

export function clampCharacterAtkSpeedFraction(value: number): number {
  return Math.min(1, Math.max(0, value))
}

export function clampCharacterCritRateFraction(value: number): number {
  return Math.min(1, Math.max(0, value))
}

export function clampCharacterBlockRateFraction(value: number): number {
  return Math.min(0.8, Math.max(0, value))
}

export function clampCharacterAbsorbFraction(value: number): number {
  return Math.min(0.8, Math.max(0, value))
}

export function clampCharacterNonNegativeFraction(value: number): number {
  if (!Number.isFinite(value)) {
    return 0
  }
  return Math.max(0, value)
}
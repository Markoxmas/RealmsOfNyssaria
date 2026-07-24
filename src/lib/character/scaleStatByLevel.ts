/**
 * Geometric level scaling: base * const^(level - 1).
 * Level 1 returns base. Result is rounded to the nearest integer.
 */
export function scaleStatByLevel(base: number, growthConst: number, level: number): number {
  if (level <= 1) {
    return Math.round(base)
  }

  return Math.round(base * growthConst ** (level - 1))
}

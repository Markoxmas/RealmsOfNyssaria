/**
 * Effective milliseconds between attacks.
 * `atkSpeed` is a fraction of how much faster attacks are (0 = baseSpeed, 0.5 = 50% faster).
 */
export function calculateAttackIntervalMs(baseSpeed: number, atkSpeed: number): number {
  return baseSpeed / (1 + Math.max(0, atkSpeed))
}

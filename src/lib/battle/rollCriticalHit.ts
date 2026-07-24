/**
 * Returns true when an attack critically strikes.
 * `random` should be in [0, 1); succeeds when random < critRate.
 */
export function rollCriticalHit(args: { critRate: number; random: number }): boolean {
  return args.random < args.critRate
}

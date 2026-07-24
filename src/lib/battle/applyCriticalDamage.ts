/**
 * Applies crit damage bonus. `critDamage` is a fraction (0.3 = +30%).
 * Non-crits return the base damage unchanged.
 */
export function applyCriticalDamage(args: {
  damage: number
  critDamage: number
  isCrit: boolean
}): number {
  if (!args.isCrit) {
    return args.damage
  }

  return Math.floor(args.damage * (1 + args.critDamage))
}

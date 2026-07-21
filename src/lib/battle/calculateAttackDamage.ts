/**
 * Rolls attack damage from atk and variance multipliers.
 * `random` should be in [0, 1]; 0 maps to lowAtk, 1 maps to highAtk.
 */
export function calculateAttackDamage(args: {
  atk: number
  lowAtk: number
  highAtk: number
  random: number
}): number {
  const multiplier = args.lowAtk + args.random * (args.highAtk - args.lowAtk)
  return Math.floor(args.atk * multiplier)
}

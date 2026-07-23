/**
 * Returns true when a drop succeeds.
 * `random` should be in [0, 1); succeeds when random < dropRate.
 */
export function rollItemDrop(args: { dropRate: number; random: number }): boolean {
  return args.random < args.dropRate
}

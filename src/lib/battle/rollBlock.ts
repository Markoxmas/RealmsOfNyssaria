/**
 * Returns true when an incoming attack is blocked.
 * `random` should be in [0, 1); succeeds when random < blockRate.
 */
export function rollBlock(args: { blockRate: number; random: number }): boolean {
  return args.random < args.blockRate
}

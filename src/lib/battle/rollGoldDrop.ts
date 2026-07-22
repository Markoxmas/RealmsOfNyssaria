/**
 * Rolls gold dropped from a defeated monster.
 * `random` should be in [0, 1); result is an integer in [lowGold, highGold] inclusive.
 */
export function rollGoldDrop(args: {
  lowGold: number
  highGold: number
  random: number
}): number {
  const min = Math.min(args.lowGold, args.highGold)
  const max = Math.max(args.lowGold, args.highGold)
  return min + Math.floor(args.random * (max - min + 1))
}

/** Time of a 1-based DoT tick. Last tick lands at apply time plus full duration. */
export function getDotTickAtMs(args: {
  appliedAt: number
  duration: number
  tickCount: number
  tickIndex: number
}): number {
  return args.appliedAt + (args.duration * args.tickIndex) / args.tickCount
}

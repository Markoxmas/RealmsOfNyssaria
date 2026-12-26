/**
 * Succeeds when `random` is in [0, chance), same convention as crit/block drops.
 * `random` should be in [0, 1).
 */
export function rollSkillProc(args: { chance: number; random: number }): boolean {
  return args.random < args.chance
}
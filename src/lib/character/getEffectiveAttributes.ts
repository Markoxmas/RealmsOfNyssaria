import type { CharacterAttributeBonuses } from '@/types/character/characterAttributeBonuses'

/** Combines base (leveling) attributes with equipment bonuses. */
export function getEffectiveAttributes(args: {
  str: number
  sta: number
  int: number
  dex: number
  bonuses: CharacterAttributeBonuses
}): CharacterAttributeBonuses {
  return {
    str: args.str + args.bonuses.str,
    sta: args.sta + args.bonuses.sta,
    int: args.int + args.bonuses.int,
    dex: args.dex + args.bonuses.dex,
  }
}

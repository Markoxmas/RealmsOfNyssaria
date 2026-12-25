import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'

/** Applies the combatant's attack variance multipliers to a skill's base damage. */
export function rollSkillVarianceDamage(args: {
  baseDamage: number
  lowAtk: number
  highAtk: number
  random: number
}): number {
  return calculateAttackDamage({
    atk: args.baseDamage,
    lowAtk: args.lowAtk,
    highAtk: args.highAtk,
    random: args.random,
  })
}

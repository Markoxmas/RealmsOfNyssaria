import { applyCriticalDamage } from '@/lib/battle/applyCriticalDamage'
import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'
import { rollCriticalHit } from '@/lib/battle/rollCriticalHit'

export type OutgoingAttackDamage = {
  damage: number
  isCrit: boolean
}

/** Rolls variance damage and optionally applies a critical strike. */
export function calculateOutgoingAttackDamage(args: {
  atk: number
  lowAtk: number
  highAtk: number
  critRate: number
  critDamage: number
  damageRandom: number
  critRandom: number
}): OutgoingAttackDamage {
  const baseDamage = calculateAttackDamage({
    atk: args.atk,
    lowAtk: args.lowAtk,
    highAtk: args.highAtk,
    random: args.damageRandom,
  })

  const isCrit = rollCriticalHit({
    critRate: args.critRate,
    random: args.critRandom,
  })

  return {
    damage: applyCriticalDamage({
      damage: baseDamage,
      critDamage: args.critDamage,
      isCrit,
    }),
    isCrit,
  }
}

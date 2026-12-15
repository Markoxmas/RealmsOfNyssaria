import { calculateAttackDamage } from '@/lib/battle/calculateAttackDamage'

/** Mid-variance damage with expected critical contribution (deterministic estimate). */
export function calculateDeterministicOutgoingAttackDamage(args: {
  atk: number
  lowAtk: number
  highAtk: number
  critRate: number
  critDamage: number
}): number {
  const baseDamage = calculateAttackDamage({
    atk: args.atk,
    lowAtk: args.lowAtk,
    highAtk: args.highAtk,
    random: 0.5,
  })

  const critRate = Math.min(1, Math.max(0, args.critRate))
  const expectedCritMultiplier = 1 + critRate * args.critDamage

  return Math.floor(baseDamage * expectedCritMultiplier)
}
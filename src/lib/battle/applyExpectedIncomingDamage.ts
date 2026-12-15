import { applyIncomingDamage } from '@/lib/battle/applyIncomingDamage'
import type { IncomingDamageResult } from '@/types/battle/incomingDamageResult'

/** Applies block as expected value (damage × (1 − blockRate)) for deterministic combat estimates. */
export function applyExpectedIncomingDamage(args: {
  rawDamage: number
  hp: number
  shield: number
  def: number
  absorb: number
  blockRate: number
}): IncomingDamageResult {
  const blockRate = Math.min(1, Math.max(0, args.blockRate))
  const expectedRaw = Math.floor(args.rawDamage * (1 - blockRate))

  return applyIncomingDamage({
    rawDamage: expectedRaw,
    hp: args.hp,
    shield: args.shield,
    def: args.def,
    absorb: args.absorb,
    blockRate: 0,
    blockRandom: 0,
  })
}
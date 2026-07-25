import { applyDefenseMitigation } from '@/lib/battle/applyDefenseMitigation'
import { rollBlock } from '@/lib/battle/rollBlock'
import type { IncomingDamageResult } from '@/types/battle/incomingDamageResult'

/**
 * Resolves incoming damage against block, defense %, absorb, then shield, then HP.
 * Order: block → def → absorb → shield → hp.
 */
export function applyIncomingDamage(args: {
  rawDamage: number
  hp: number
  shield: number
  def: number
  absorb: number
  blockRate: number
  blockRandom: number
}): IncomingDamageResult {
  if (
    rollBlock({
      blockRate: args.blockRate,
      random: args.blockRandom,
    })
  ) {
    return {
      isBlocked: true,
      damage: 0,
      hp: args.hp,
      shield: args.shield,
    }
  }

  const afterDef = applyDefenseMitigation(args.rawDamage, args.def)
  const absorb = Math.min(1, Math.max(0, args.absorb))
  const damage = Math.floor(afterDef * (1 - absorb))

  let shield = args.shield
  let hp = args.hp

  if (damage <= shield) {
    shield -= damage
  } else {
    const damageToHp = damage - shield
    shield = 0
    hp = Math.max(0, hp - damageToHp)
  }

  return {
    isBlocked: false,
    damage,
    hp,
    shield,
  }
}

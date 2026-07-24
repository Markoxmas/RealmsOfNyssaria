/**
 * Heals the attacker for a fraction of damage dealt, capped at maxHp.
 * `bloodsuck` is a fraction (0.1 = heal 10% of damage).
 */
export function applyBloodsuckHeal(args: {
  hp: number
  maxHp: number
  damageDealt: number
  bloodsuck: number
}): { hp: number; heal: number } {
  const bloodsuck = Math.min(1, Math.max(0, args.bloodsuck))
  const heal = Math.floor(args.damageDealt * bloodsuck)

  if (heal <= 0) {
    return { hp: args.hp, heal: 0 }
  }

  return {
    hp: Math.min(args.maxHp, args.hp + heal),
    heal,
  }
}

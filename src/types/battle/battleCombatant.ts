import type { SkillLoadout } from '@/types/skills/skillLoadout'

/** Stats needed to resolve combat rounds. */
export type BattleCombatant = {
  atk: number
  lowAtk: number
  highAtk: number
  /** Effective milliseconds between attacks when the combatant has no usable skills. */
  atkIntervalMs: number
  hp: number
  /** Maximum HP (caps bloodsuck healing). */
  maxHp: number
  /** Current spendable class resource; omitted for monsters. */
  resource?: number
  /** Maximum class resource pool; omitted for monsters. */
  maxResource?: number
  /** Defense used as damageTaken = damage × (100 / (100 + DEF)). */
  def: number
  /** Chance to critically strike (0-1). */
  critRate: number
  /** Bonus damage fraction on crit (0.3 = +30%). */
  critDamage: number
  /** Chance to fully block an incoming attack (0-1). */
  blockRate: number
  /** Fraction of incoming damage absorbed after defense (0-1). */
  absorb: number
  /** Temporary hit points depleted before HP. */
  shield: number
  /** Fraction of dealt damage healed (0-1). */
  bloodsuck: number
  /** STR used for skill damage scaling. */
  scalingStr: number
  /** DEX used for skill damage scaling. */
  scalingDex: number
  /** INT used for skill damage scaling. */
  scalingInt: number
  /** Priority skill slots (index 0 is highest priority). */
  skillLoadout: SkillLoadout
}

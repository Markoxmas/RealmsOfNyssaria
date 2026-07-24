/** Result of applying defensive stats to an incoming hit. */
export type IncomingDamageResult = {
  isBlocked: boolean
  /** Damage applied to shield + HP after defenses (0 when blocked). */
  damage: number
  hp: number
  shield: number
}

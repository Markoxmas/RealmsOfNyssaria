/** Class-specific spendable combat resource (MP, rage, energy, etc.). */
export type GameClassCombatResource = {
  id: string
  name: string
  /** Hex color for HUD bars, e.g. `#3b82f6`. */
  barColor: string
  /** Level-1 pool before primary-attribute bonus (same growth pattern as HP). */
  baseMax: number
}
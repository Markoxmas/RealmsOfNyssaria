/** Stats needed to resolve combat rounds. */
export type BattleCombatant = {
  atk: number
  lowAtk: number
  highAtk: number
  /** Milliseconds between attacks. */
  speed: number
  hp: number
}

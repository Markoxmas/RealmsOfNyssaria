/**
 * Applies percentage defense mitigation:
 * damageTaken = damage × (100 / (100 + DEF))
 */
export function applyDefenseMitigation(damage: number, def: number): number {
  const safeDef = Math.max(0, def)
  return Math.floor(damage * (100 / (100 + safeDef)))
}

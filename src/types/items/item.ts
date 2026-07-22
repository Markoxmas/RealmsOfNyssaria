export type Item = {
  id: string
  name: string
  /** When true, multiple units can share one inventory slot. */
  stackable?: boolean
  /** Maximum units per slot when stackable. */
  maxStack?: number
}

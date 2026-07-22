export type Item = {
  id: string
  name: string
  /** Icon asset name under public/assets/items/ without extension, e.g. palmLog. */
  icon?: string
  /** When true, multiple units can share one inventory slot. Defaults to true. */
  stackable?: boolean
  /** Maximum units per slot when stackable. Defaults to 9999. */
  maxStack?: number
}

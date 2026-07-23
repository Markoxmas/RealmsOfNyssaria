export type Item = {
  id: string
  name: string
  /** Icon asset name under public/assets/items/ without extension, e.g. palmLog. */
  icon?: string
  /** Maximum units per inventory slot. Defaults to 9999. Use 1 for unstackable items. */
  maxStack?: number
}

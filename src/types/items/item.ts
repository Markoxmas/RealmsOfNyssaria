import type { ItemType } from '@/types/items/itemType'

export type Item = {
  id: string
  name: string
  /** High-level category such as profession or equipment. */
  type: ItemType
  /**
   * Optional refinement of type.
   * For profession items: profession id (e.g. woodcutting).
   * For equipment items: equipment item subtype (e.g. head, ring, mainHand).
   */
  subtype?: string
  /** Icon asset name under public/assets/items/ without extension, e.g. palmLog. */
  icon: string
  /** Maximum units per inventory slot. Defaults to 9999. Use 1 for unstackable items. */
  maxStack?: number
}

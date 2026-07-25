import type { CharacterClassId } from '@/types/character/characterClassId'
import type { ItemRarity } from '@/types/items/itemRarity'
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
  /**
   * Item power tier (0+). Tier 0 is baseline and not shown in UI.
   * Higher tiers are typically raid/boss drops.
   */
  tier: number
  /** Maximum units per inventory slot. Defaults to 9999. Use 1 for unstackable items. */
  maxStack?: number
  /**
   * Equipment rarity (common, uncommon, rare, epic, unique).
   * Required for equipment items; drives border and tooltip name color.
   */
  rarity?: ItemRarity
  /** Optional class restriction; when set, only that class can equip the item. */
  classId?: CharacterClassId
  /** Optional minimum character level required to equip. */
  requiredLevel?: number
  /**
   * Profession gather duration in milliseconds per unit.
   * Required for profession items.
   */
  duration?: number
  /**
   * Profession experience granted when gathering one unit.
   * Required for profession items.
   */
  exp?: number
  /**
   * Minimum profession level required to gather this item.
   * Required for profession items.
   */
  level?: number
  /** Optional strength bonus (typically on equipment). */
  str?: number
  /** Optional stamina bonus (typically on equipment). */
  sta?: number
  /** Optional intellect bonus (typically on equipment). */
  int?: number
  /** Optional dexterity bonus (typically on equipment). */
  dex?: number
}

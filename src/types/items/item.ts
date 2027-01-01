import type { CharacterClassId } from '@/types/character/characterClassId'
import type { CharacterItemStatBonus } from '@/types/character/characterItemStatBonus'
import type { ConsumableResourceId } from '@/types/items/consumableResourceId'
import type { EquipmentItemSubtype } from '@/types/items/equipmentItemSubtype'
import type { ItemRarity } from '@/types/items/itemRarity'
import type { ReputationGrant } from '@/types/reputation/reputationGrant'

/** Shared fields present on every item. */
export type ItemBase = {
  id: string
  name: string
  /** Icon asset name under public/assets/items/ without extension, e.g. palmLog. */
  icon: string
  /** Maximum units per inventory slot. Defaults to 9999. Not used for equipment (always 1). */
  maxStack?: number
}

/** Gathered materials and craft inputs/outputs. */
export type ProfessionItem = ItemBase & {
  type: 'profession'
  /** Profession id this item belongs to (e.g. woodcutting, smithing). */
  subtype: string
  /** Gather duration in milliseconds per unit. Set with exp and level for gatherables. */
  duration?: number
  /** Profession experience granted when gathering one unit. */
  exp?: number
  /** Minimum profession level required to gather this item. */
  level?: number
  /** Standing changes per gathered unit (× gather amount). */
  reputationOnGather?: ReputationGrant[]
}

/** Profession item that can be gathered (all gather fields present). */
export type GatherProfessionItem = ProfessionItem & {
  duration: number
  exp: number
  level: number
}

/** Equippable gear (always unstackable; tier is equipment-only). */
export type EquipmentItem = ItemBase & {
  type: 'equipment'
  subtype: EquipmentItemSubtype
  rarity: ItemRarity
  /**
   * Item power tier (0+). Tier 0 is baseline and not shown in UI.
   * Higher tiers are typically raid/boss drops.
   */
  tier: number
  /** When set, only that class can equip the item. */
  classId?: CharacterClassId
  /** Minimum character level required to equip. */
  requiredLevel?: number
  str?: number
  sta?: number
  int?: number
  dex?: number
  /** Number of gem sockets (0–3). */
  gemSlots: number
  /** Gem item ids socketed in this piece (length ≤ gemSlots). */
  gems: string[]
  /** Applied enchantment item id, at most one per piece. */
  enchantment?: string
  /** Config-only: maximum times identical items can be fused into this template. */
  fusion?: number
  /** Runtime: how many fuses have been applied to this instance. */
  fusionLevel?: number
  /** Direct stat bonuses on the piece, in addition to gems/enchantment. */
  bonuses: CharacterItemStatBonus[]
}

/** Quest objective items (e.g. tokens collected from kills). */
export type QuestItem = ItemBase & {
  type: 'quest'
  subtype?: string
}

/** Openable containers; loot tables live in chests.yaml keyed by this item id. */
export type ChestItem = ItemBase & {
  type: 'chest'
}

/** Food and potions that restore HP or a class combat resource (use logic: plan 009). */
export type ConsumableItem = ItemBase & {
  type: 'consumable'
  resourceId: ConsumableResourceId
  restoreAmount: number
  /** Reuse lockout after a battle use (ms). */
  cooldown: number
}

/** Socketable gem with a single character stat bonus. */
export type GemItem = ItemBase & {
  type: 'gem'
  bonus: CharacterItemStatBonus
}

/** Applies to one piece of equipment; may affect multiple stats. */
export type EnchantmentItem = ItemBase & {
  type: 'enchantment'
  /** Equipment subtypes this enchantment can be applied to. */
  equipment: EquipmentItemSubtype[]
  bonuses: CharacterItemStatBonus[]
}

/** Discriminated union of all item kinds. */
export type Item =
  | ProfessionItem
  | EquipmentItem
  | QuestItem
  | ChestItem
  | GemItem
  | EnchantmentItem
  | ConsumableItem

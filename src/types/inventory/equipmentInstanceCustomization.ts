/** Socketed gems and applied enchantment for one equipment stack (inventory or worn). */
export type EquipmentInstanceCustomization = {
  /** Gem item id per socket index (may be sparse). */
  gems: string[]
  /** Applied enchantment id; `null` clears a config default enchantment. */
  enchantment?: string | null
}
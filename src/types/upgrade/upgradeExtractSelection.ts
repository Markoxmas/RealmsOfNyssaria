/** Socket or enchantment line selected for extraction on the Upgrade screen. */
export type UpgradeExtractSelection =
  | { kind: 'gem'; gemSlotIndex: number }
  | { kind: 'enchantment' }
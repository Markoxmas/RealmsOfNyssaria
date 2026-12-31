import { defaultItemsById } from '@/config/default/loaders/items'
import type { PetCollectAbility } from '@/types/pets/petCollectAbility'

export function formatPetCollectIntervalLabel(intervalMs: number): string {
  if (intervalMs % 60_000 === 0) {
    const minutes = intervalMs / 60_000
    return minutes === 1 ? '1 min' : `${minutes} min`
  }

  return `${Math.round(intervalMs / 1000)}s`
}

export function formatPetCollectAbilityLines(ability: PetCollectAbility): string[] {
  const intervalLabel = formatPetCollectIntervalLabel(ability.intervalMs)
  const dropLines = ability.drops.map((drop) => {
    const itemName = defaultItemsById[drop.itemId]?.name ?? drop.itemId
    return `${drop.chance}% ${itemName}`
  })

  return [`Every ${intervalLabel}: ${dropLines.join(', ')}`]
}
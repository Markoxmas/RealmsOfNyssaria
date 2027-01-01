import type { ChestDefinition } from '@/types/chests/chestDefinition'
import type { ChestLootEntry } from '@/types/chests/chestLootEntry'
import type { ChestLootGrant } from '@/types/chests/chestLootGrant'

function pickWeightedLootEntry(
  entries: readonly ChestLootEntry[],
  random: number,
): ChestLootEntry | null {
  if (entries.length === 0) {
    return null
  }

  const totalWeight = entries.reduce((sum, entry) => sum + entry.dropRate, 0)
  if (totalWeight <= 0) {
    return null
  }

  let cursor = random * totalWeight
  for (const entry of entries) {
    cursor -= entry.dropRate
    if (cursor < 0) {
      return entry
    }
  }

  return entries[entries.length - 1] ?? null
}

function entryToGrant(entry: ChestLootEntry): ChestLootGrant {
  if (entry.kind === 'gold') {
    return { kind: 'gold', amount: entry.amount }
  }

  return { kind: 'item', itemId: entry.itemId, amount: entry.amount }
}

/** Runs every roll group on a chest definition and returns grants (one per group when weight allows). */
export function rollChestLoot(
  chest: ChestDefinition,
  random: () => number,
): ChestLootGrant[] {
  const grants: ChestLootGrant[] = []

  for (const rollGroup of chest.rolls) {
    const entry = pickWeightedLootEntry(rollGroup, random())
    if (!entry) {
      continue
    }

    grants.push(entryToGrant(entry))
  }

  return grants
}
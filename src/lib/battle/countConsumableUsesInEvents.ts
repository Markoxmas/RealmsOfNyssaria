import type { BattleEvent } from '@/types/battle/battleEvent'

/** Counts consumable uses in events, optionally before a time or before an index. */
export function countConsumableUsesInEvents(args: {
  events: readonly BattleEvent[]
  upToIndex?: number
  upToAt?: number
}): Record<string, number> {
  const uses: Record<string, number> = {}
  const lastIndex =
    args.upToIndex === undefined
      ? args.events.length - 1
      : Math.min(args.upToIndex, args.events.length - 1)

  for (let index = 0; index <= lastIndex; index += 1) {
    const event = args.events[index]
    if (!event || event.kind !== 'consumableUse' || !event.consumableItemId) {
      continue
    }

    if (args.upToAt !== undefined && event.at > args.upToAt) {
      continue
    }

    uses[event.consumableItemId] = (uses[event.consumableItemId] ?? 0) + 1
  }

  return uses
}
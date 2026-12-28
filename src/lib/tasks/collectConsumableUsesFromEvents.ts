import type { BattleEvent } from '@/types/battle/battleEvent'

/** Aggregates consumable template ids used in an event index range (inclusive). */
export function collectConsumableUsesFromEvents(args: {
  events: readonly BattleEvent[]
  fromIndex: number
  toIndex: number
  nowMs?: number
}): Record<string, number> {
  const uses: Record<string, number> = {}
  const from = Math.max(0, args.fromIndex)
  const to = Math.min(args.toIndex, args.events.length - 1)

  for (let index = from; index <= to; index += 1) {
    const event = args.events[index]
    if (!event || event.kind !== 'consumableUse' || !event.consumableItemId) {
      continue
    }

    if (args.nowMs !== undefined && event.at > args.nowMs) {
      break
    }

    const itemId = event.consumableItemId
    uses[itemId] = (uses[itemId] ?? 0) + 1
  }

  return uses
}
import { useEffect, useMemo, useRef, useState } from 'react'
import { getCombatFloatingTextsFromEvent } from '@/lib/battle/getCombatFloatingTextsFromEvent'
import type { BattleEvent } from '@/types/battle/battleEvent'
import type { CombatFloatingTextItem } from '@/types/battle/combatFloatingText'
import { getCombatFloatingTextDurationMs } from '@/types/battle/combatFloatingText'

function isExpired(item: CombatFloatingTextItem, nowMs: number): boolean {
  return nowMs - item.spawnedAtMs >= getCombatFloatingTextDurationMs(item)
}

function lastEventIndexAtOrBefore(events: BattleEvent[], nowMs: number): number {
  let last = -1
  for (let index = 0; index < events.length; index += 1) {
    if (events[index].at > nowMs) {
      break
    }
    last = index
  }
  return last
}

/**
 * Spawns floating combat numbers as playback crosses each event timestamp.
 * Skips events that already passed before this hook mounts (no backlog flood).
 */
export function useBattleCombatFloatingTexts(
  events: BattleEvent[],
  nowMs: number,
  resetKey: string,
  playbackBattleIndex: number,
): {
  characterFloats: CombatFloatingTextItem[]
  monsterFloats: CombatFloatingTextItem[]
} {
  const [items, setItems] = useState<CombatFloatingTextItem[]>([])
  const lastProcessedIndexRef = useRef(-1)
  const initializedRef = useRef(false)

  useEffect(() => {
    initializedRef.current = false
    lastProcessedIndexRef.current = -1
    setItems([])
  }, [resetKey])

  useEffect(() => {
    setItems([])
  }, [playbackBattleIndex])

  useEffect(() => {
    if (!initializedRef.current) {
      lastProcessedIndexRef.current = lastEventIndexAtOrBefore(events, nowMs)
      initializedRef.current = true
      return
    }

    const spawned: CombatFloatingTextItem[] = []
    let cursor = lastProcessedIndexRef.current

    for (let index = cursor + 1; index < events.length; index += 1) {
      const event = events[index]
      if (event.at > nowMs) {
        break
      }
      spawned.push(...getCombatFloatingTextsFromEvent(event, index, nowMs))
      cursor = index
    }

    if (cursor !== lastProcessedIndexRef.current) {
      lastProcessedIndexRef.current = cursor
      if (spawned.length > 0) {
        setItems((previous) => [
          ...previous.filter((item) => !isExpired(item, nowMs)),
          ...spawned,
        ])
      }
    }
  }, [events, nowMs])

  const visible = useMemo(
    () => items.filter((item) => !isExpired(item, nowMs)),
    [items, nowMs],
  )

  return useMemo(
    () => ({
      characterFloats: visible.filter((item) => item.target === 'character'),
      monsterFloats: visible.filter((item) => item.target === 'monster'),
    }),
    [visible],
  )
}
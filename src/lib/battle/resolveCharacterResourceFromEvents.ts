import type { BattleEvent } from '@/types/battle/battleEvent'
import {
  getTaskCharacterResourceAtStart,
  getTaskCharacterTotalResource,
} from '@/lib/battle/getTaskCharacterResourceFields'

type CombatTaskResourceFields = {
  characterTotalResource?: number
  characterResourceAtStart?: number
}

/**
 * Replays resource up to `upToIndex`, ignoring `castStart` snapshots so the bar
 * does not jump back to the pre-cast pool while a cast bar is filling.
 */
export function resolveCharacterResourceFromEvents(args: {
  events: readonly BattleEvent[]
  upToIndex: number
  task: CombatTaskResourceFields
}): { characterResource: number; characterMaxResource: number } {
  let characterResource = getTaskCharacterResourceAtStart(args.task)
  let characterMaxResource = getTaskCharacterTotalResource(args.task)

  const lastIndex = Math.min(args.upToIndex, args.events.length - 1)
  for (let index = 0; index <= lastIndex; index += 1) {
    const event = args.events[index]

    if (event.characterMaxResource !== undefined) {
      characterMaxResource = event.characterMaxResource
    }

    if (event.kind === 'castStart') {
      continue
    }

    if (event.characterResource !== undefined) {
      characterResource = event.characterResource
    }
  }

  return { characterResource, characterMaxResource }
}
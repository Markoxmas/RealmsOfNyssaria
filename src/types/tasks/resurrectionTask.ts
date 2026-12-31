import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

/** Timed wait after death before the next battle segment in the same farm chain. */
export type ResurrectionTask = {
  kind: 'resurrection'
  id: string
  monsterId: string
  monsterName: string
  characterName: string
  characterTotalHp: number
  characterTotalResource: number
  startedAt: number
  endsAt: number
  activityLocation?: TaskActivityLocation
}
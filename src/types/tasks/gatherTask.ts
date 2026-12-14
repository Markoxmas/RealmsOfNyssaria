import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

export type GatherTask = {
  kind: 'gather'
  id: string
  professionName: string
  itemId: string
  itemName: string
  amount: number
  /** Duration to gather one unit, in milliseconds. */
  durationMs: number
  startedAt: number
  endsAt: number
  /** How many completed units have already been granted to inventory. */
  grantedAmount: number
  activityLocation?: TaskActivityLocation
}

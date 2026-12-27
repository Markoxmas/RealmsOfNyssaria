import type { CraftStack } from '@/types/professions/craftStack'
import type { TaskActivityLocation } from '@/types/tasks/taskActivityLocation'

export type CraftTask = {
  kind: 'craft'
  id: string
  professionId: string
  professionName: string
  craftId: string
  /** Display name for the craft (usually primary output item name). */
  craftName: string
  amount: number
  /** Duration to complete one craft, in milliseconds. */
  durationMs: number
  /** Profession experience granted per completed craft. */
  expPerCraft: number
  /** Materials consumed per completed craft. */
  materials: CraftStack[]
  outputs: CraftStack[]
  startedAt: number
  endsAt: number
  /** How many completed crafts have already granted outputs/exp/materials. */
  grantedAmount: number
  activityLocation?: TaskActivityLocation
}

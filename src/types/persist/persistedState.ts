import type { GatherTask } from '@/types/tasks/gatherTask'

/** Slices written to and restored from localStorage when persistence is enabled. */
export type PersistedState = {
  map: {
    row: number
    col: number
  }
  tasks: {
    items: GatherTask[]
  }
}

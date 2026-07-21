import type { TaskItem } from '@/types/tasks/taskItem'

/** Slices written to and restored from localStorage when persistence is enabled. */
export type PersistedState = {
  map: {
    row: number
    col: number
  }
  tasks: {
    items: TaskItem[]
  }
}

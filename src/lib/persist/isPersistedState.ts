import type { PersistedState } from '@/types/persist/persistedState'
import type { GatherTask } from '@/types/tasks/gatherTask'

function isGatherTask(value: unknown): value is GatherTask {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>

  return (
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.professionName === 'string' &&
    typeof task.itemId === 'string' &&
    typeof task.itemName === 'string' &&
    typeof task.amount === 'number' &&
    Number.isInteger(task.amount) &&
    task.amount > 0 &&
    typeof task.durationMs === 'number' &&
    Number.isFinite(task.durationMs) &&
    task.durationMs > 0 &&
    typeof task.startedAt === 'number' &&
    Number.isFinite(task.startedAt) &&
    typeof task.endsAt === 'number' &&
    Number.isFinite(task.endsAt)
  )
}

export function isPersistedState(value: unknown): value is PersistedState {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const state = value as Record<string, unknown>
  const map = state.map
  const tasks = state.tasks

  if (typeof map !== 'object' || map === null) {
    return false
  }

  if (typeof tasks !== 'object' || tasks === null) {
    return false
  }

  const mapRecord = map as Record<string, unknown>
  const tasksRecord = tasks as Record<string, unknown>

  return (
    typeof mapRecord.row === 'number' &&
    Number.isInteger(mapRecord.row) &&
    typeof mapRecord.col === 'number' &&
    Number.isInteger(mapRecord.col) &&
    Array.isArray(tasksRecord.items) &&
    tasksRecord.items.every(isGatherTask)
  )
}

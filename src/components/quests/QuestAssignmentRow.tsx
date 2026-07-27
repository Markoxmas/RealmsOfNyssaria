import type { QuestAssignment } from '@/types/quests/questAssignment'

type QuestAssignmentRowProps = {
  assignment: QuestAssignment
  /** Progress toward the assignment amount. */
  current?: number
  showCreateTask?: boolean
  createTaskDisabled?: boolean
  onCreateTask?: () => void
}

export function QuestAssignmentRow({
  assignment,
  current = 0,
  showCreateTask = false,
  createTaskDisabled = false,
  onCreateTask,
}: QuestAssignmentRowProps) {
  const clampedCurrent = Math.min(Math.max(current, 0), assignment.amount)

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-stone-700/70 bg-stone-950/30 px-3 py-2 text-sm text-stone-100">
      <span className="min-w-0">
        {assignment.description}{' '}
        <span className="tabular-nums text-stone-300">
          {clampedCurrent}/{assignment.amount}
        </span>
      </span>

      {showCreateTask ? (
        <button
          type="button"
          disabled={createTaskDisabled}
          onClick={(event) => {
            event.preventDefault()
            onCreateTask?.()
          }}
          className="shrink-0 rounded-sm border border-amber-700/60 bg-amber-900/40 px-3 py-1.5 text-xs text-amber-50 transition-colors hover:bg-amber-800/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900/40 disabled:text-stone-500"
        >
          Create task
        </button>
      ) : null}
    </li>
  )
}

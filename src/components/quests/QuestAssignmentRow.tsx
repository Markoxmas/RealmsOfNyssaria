import type { QuestAssignment } from '@/types/quests/questAssignment'

type QuestAssignmentRowProps = {
  assignment: QuestAssignment
  /** Progress toward the assignment amount. Defaults to 0 until tracking exists. */
  current?: number
}

export function QuestAssignmentRow({ assignment, current = 0 }: QuestAssignmentRowProps) {
  const clampedCurrent = Math.min(Math.max(current, 0), assignment.amount)

  return (
    <li className="rounded-sm border border-stone-700/70 bg-stone-950/30 px-3 py-2 text-sm text-stone-100">
      {assignment.description}{' '}
      <span className="tabular-nums text-stone-300">
        {clampedCurrent}/{assignment.amount}
      </span>
    </li>
  )
}

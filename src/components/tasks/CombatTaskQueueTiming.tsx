import { formatTaskCountdown } from '@/lib/tasks/formatTaskCountdown'
import type { BattleTaskProgress } from '@/types/tasks/battleTaskProgress'

type CombatTaskQueueTimingProps = {
  progress: BattleTaskProgress
}

export function CombatTaskQueueTiming({ progress }: CombatTaskQueueTimingProps) {
  const estimatedTotalMs = progress.estimatedTotalMs
  const hasEstimate = estimatedTotalMs !== undefined && estimatedTotalMs > 0

  if (progress.isComplete) {
    return (
      <div className="text-right text-sm text-stone-400">
        <p>Done</p>
        {hasEstimate && progress.elapsedMs !== undefined ? (
          <p className="mt-1">{formatTaskCountdown(progress.elapsedMs)}</p>
        ) : null}
      </div>
    )
  }

  if (!hasEstimate) {
    return (
      <div className="text-right text-sm text-stone-400">
        <p>~{formatTaskCountdown(progress.remainingMs)}</p>
      </div>
    )
  }

  const elapsedMs = progress.elapsedMs ?? 0

  return (
    <div className="text-right text-sm text-stone-400">
      <p>{formatTaskCountdown(elapsedMs)}</p>
      <p className="mt-1">Est. {formatTaskCountdown(estimatedTotalMs)}</p>
    </div>
  )
}
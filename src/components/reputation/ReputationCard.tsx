import { ReputationStandingBar } from '@/components/reputation/ReputationStandingBar'
import { getReputationStandingProgress } from '@/lib/reputation/getReputationStandingProgress'
import { getReputationLevelLegendStyle } from '@/lib/reputation/reputationLevelLegendStyles'
import { reputationLevelLabels } from '@/types/reputation/reputationLevelLabels'
import type { Reputation } from '@/types/reputation/reputation'

type ReputationCardProps = {
  reputation: Reputation
  points: number
}

export function ReputationCard({ reputation, points }: ReputationCardProps) {
  const progress = getReputationStandingProgress(reputation, points)
  const tierStyle = getReputationLevelLegendStyle(progress.levelIndex)
  const nextLevelLabel =
    !progress.isMaxLevel && progress.tierMaxPoints !== null
      ? reputationLevelLabels[progress.levelIndex + 1]
      : null
  const tierProgressLabel = progress.isMaxLevel
    ? 'Max standing'
    : nextLevelLabel
      ? `${progress.pointsIntoTier} / ${progress.pointsNeededForTier} toward ${nextLevelLabel}`
      : `${progress.pointsIntoTier} / ${progress.pointsNeededForTier}`

  return (
    <article
      className={`rounded-sm border px-4 py-3 ${tierStyle.cardClassName} ${tierStyle.borderClassName}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-lg text-amber-50">{reputation.name}</h2>
        <span className="text-sm font-medium text-sky-200/90">{progress.levelLabel}</span>
      </div>
      <p className="mt-1 text-sm text-stone-400">{reputation.description}</p>
      <div className="mt-3 flex flex-col gap-1">
        <div className="flex items-center justify-between text-xs text-stone-400">
          <span>{progress.points} reputation points</span>
          <span>{tierProgressLabel}</span>
        </div>
        <ReputationStandingBar
          currentIntoTier={progress.pointsIntoTier}
          neededForTier={progress.pointsNeededForTier}
          isMaxLevel={progress.isMaxLevel}
          ariaLabel={`${progress.levelLabel} standing progress`}
        />
      </div>
    </article>
  )
}
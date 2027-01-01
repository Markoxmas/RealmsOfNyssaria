import { useAppDispatch } from '@/app/hooks'
import { AchievementProgressBar } from '@/components/achievements/AchievementProgressBar'
import { LootStackCell } from '@/components/items/LootStackCell'
import { defaultItemsById } from '@/config/default/loaders/items'
import { claimAchievementReward } from '@/features/achievements/claimAchievementReward'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgress } from '@/types/achievements/achievementProgress'

type AchievementCardProps = {
  achievement: Achievement
  progress: AchievementProgress
  isRewardClaimed: boolean
}

export function AchievementCard({
  achievement,
  progress,
  isRewardClaimed,
}: AchievementCardProps) {
  const dispatch = useAppDispatch()
  const rewardItem = achievement.rewardItem
  const item = rewardItem ? defaultItemsById[rewardItem.id] : undefined
  const showReward =
    rewardItem !== undefined && item !== undefined && !isRewardClaimed
  const canClaim = showReward && progress.isUnlocked

  function handleClaim() {
    if (!canClaim) {
      return
    }
    dispatch(claimAchievementReward(achievement.id))
  }

  return (
    <article
      className={`rounded-sm border px-4 py-3 ${
        progress.isUnlocked
          ? 'border-amber-600/60 bg-amber-950/20'
          : 'border-stone-600/80 bg-stone-950/30'
      }`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="font-serif text-base text-amber-50">{achievement.name}</h2>
          {progress.isUnlocked ? (
            <span className="shrink-0 rounded-sm border border-amber-600/50 bg-amber-900/40 px-2 py-0.5 text-xs text-amber-100">
              Complete
            </span>
          ) : null}
        </div>
        <p className="text-sm text-stone-400">{achievement.description}</p>
        <AchievementProgressBar
          current={progress.current}
          target={progress.target}
          isUnlocked={progress.isUnlocked}
          label="Progress"
        />
        {showReward ? (
          <div className="flex flex-wrap items-center gap-3 border-t border-stone-700/60 pt-3">
            <LootStackCell
              name={item.name}
              icon={item.icon}
              amount={rewardItem.amount}
              item={item}
              size="compact"
            />
            {canClaim ? (
              <button
                type="button"
                onClick={handleClaim}
                className="rounded-sm border border-amber-600/70 bg-amber-900/50 px-3 py-1.5 text-sm font-medium text-amber-50 transition hover:bg-amber-800/60"
              >
                Claim
              </button>
            ) : (
              <span className="text-xs text-stone-500">Complete this achievement to claim.</span>
            )}
          </div>
        ) : null}
      </div>
    </article>
  )
}
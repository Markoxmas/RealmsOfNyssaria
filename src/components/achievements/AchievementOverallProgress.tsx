import { AchievementProgressBar } from '@/components/achievements/AchievementProgressBar'

type AchievementOverallProgressProps = {
  unlockedCount: number
  totalCount: number
}

export function AchievementOverallProgress({
  unlockedCount,
  totalCount,
}: AchievementOverallProgressProps) {
  const safeTotal = Math.max(totalCount, 1)

  return (
    <div className="rounded-sm border border-stone-700/70 bg-stone-950/40 px-4 py-3">
      <AchievementProgressBar
        current={unlockedCount}
        target={safeTotal}
        isUnlocked={unlockedCount >= totalCount && totalCount > 0}
        label={`Achievements completed (${unlockedCount} / ${totalCount})`}
      />
    </div>
  )
}
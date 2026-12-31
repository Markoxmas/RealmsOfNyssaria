import { AchievementProgressBar } from '@/components/achievements/AchievementProgressBar'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgress } from '@/types/achievements/achievementProgress'

type AchievementCardProps = {
  achievement: Achievement
  progress: AchievementProgress
}

export function AchievementCard({ achievement, progress }: AchievementCardProps) {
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
      </div>
    </article>
  )
}
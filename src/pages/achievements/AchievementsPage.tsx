import { useMemo, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { AchievementCard } from '@/components/achievements/AchievementCard'
import { AchievementOverallProgress } from '@/components/achievements/AchievementOverallProgress'
import { defaultAchievementsConfig } from '@/config/default/loaders/achievements'
import { selectAchievementsState } from '@/features/achievements/achievementsSlice'
import { getAchievementCompletionCounts } from '@/lib/achievements/getAchievementCompletionCounts'
import { getAchievementProgress } from '@/lib/achievements/getAchievementProgress'

export function AchievementsPage() {
  const achievementsState = useAppSelector(selectAchievementsState)
  const [hideCompleted, setHideCompleted] = useState(false)

  const { unlockedCount, totalCount } = useMemo(
    () => getAchievementCompletionCounts(defaultAchievementsConfig.achievements, achievementsState),
    [achievementsState],
  )

  const visibleAchievements = useMemo(() => {
    if (!hideCompleted) {
      return defaultAchievementsConfig.achievements
    }

    return defaultAchievementsConfig.achievements.filter(
      (achievement) => !getAchievementProgress(achievement, achievementsState).isUnlocked,
    )
  }, [achievementsState, hideCompleted])

  return (
    <section className="mx-auto flex h-full w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Achievements</h1>
        <p className="mt-1 text-sm text-stone-400">
          Lifetime milestones tracked as you play. Progress updates when you defeat monsters in
          combat.
        </p>
      </div>

      <AchievementOverallProgress unlockedCount={unlockedCount} totalCount={totalCount} />

      <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-300">
        <input
          type="checkbox"
          checked={hideCompleted}
          onChange={(event) => {
            setHideCompleted(event.target.checked)
          }}
          className="size-4 rounded-sm border border-stone-600 bg-stone-950 accent-amber-600"
        />
        Hide completed achievements
      </label>

      <ul className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pb-4">
        {visibleAchievements.length === 0 ? (
          <li className="rounded-sm border border-stone-700/60 bg-stone-950/30 px-4 py-6 text-center text-sm text-stone-500">
            {hideCompleted ? 'No incomplete achievements to show.' : 'No achievements configured.'}
          </li>
        ) : (
          visibleAchievements.map((achievement) => (
            <li key={achievement.id}>
              <AchievementCard
                achievement={achievement}
                progress={getAchievementProgress(achievement, achievementsState)}
              />
            </li>
          ))
        )}
      </ul>
    </section>
  )
}
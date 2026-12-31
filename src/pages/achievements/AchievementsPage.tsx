import { useMemo, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { AchievementCard } from '@/components/achievements/AchievementCard'
import { AchievementOverallProgress } from '@/components/achievements/AchievementOverallProgress'
import { AchievementPageTabBar } from '@/components/achievements/AchievementPageTabBar'
import { defaultAchievementsConfig } from '@/config/default/loaders/achievements'
import { selectAchievementsState } from '@/features/achievements/achievementsSlice'
import { selectOwnedMountIds } from '@/features/mounts/mountsSlice'
import { selectOwnedPetIds } from '@/features/pets/petsSlice'
import { selectQuestEntries } from '@/features/quests/questsSlice'
import { buildAchievementProgressContext } from '@/lib/achievements/buildAchievementProgressContext'
import { getAchievementCompletionCounts } from '@/lib/achievements/getAchievementCompletionCounts'
import { getAchievementPageTabId } from '@/lib/achievements/getAchievementPageTabId'
import { getAchievementProgress } from '@/lib/achievements/getAchievementProgress'
import type { AchievementPageTabId } from '@/types/achievements/achievementPageTabId'

export function AchievementsPage() {
  const achievementsState = useAppSelector(selectAchievementsState)
  const professionProgressById = useAppSelector((state) => state.professions.progressById)
  const questEntriesById = useAppSelector(selectQuestEntries)
  const ownedPetIds = useAppSelector(selectOwnedPetIds)
  const ownedMountIds = useAppSelector(selectOwnedMountIds)
  const [activeTab, setActiveTab] = useState<AchievementPageTabId>('monsters')
  const [hideCompleted, setHideCompleted] = useState(false)

  const progressContext = useMemo(
    () =>
      buildAchievementProgressContext({
        professionProgressById,
        questEntriesById,
        ownedPetIds,
        ownedMountIds,
      }),
    [professionProgressById, questEntriesById, ownedPetIds, ownedMountIds],
  )

  const { unlockedCount, totalCount } = useMemo(
    () =>
      getAchievementCompletionCounts(
        defaultAchievementsConfig.achievements,
        achievementsState,
        progressContext,
      ),
    [achievementsState, progressContext],
  )

  const visibleAchievements = useMemo(() => {
    return defaultAchievementsConfig.achievements.filter((achievement) => {
      if (getAchievementPageTabId(achievement.criteria) !== activeTab) {
        return false
      }

      if (!hideCompleted) {
        return true
      }

      return !getAchievementProgress(achievement, achievementsState, progressContext).isUnlocked
    })
  }, [achievementsState, activeTab, hideCompleted, progressContext])

  return (
    <section className="mx-auto flex h-full w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Achievements</h1>
        <p className="mt-1 text-sm text-stone-400">
          Lifetime milestones for combat, items, professions, quests, and companions. Selling or
          using items
          does not reduce obtain progress.
        </p>
      </div>

      <AchievementOverallProgress unlockedCount={unlockedCount} totalCount={totalCount} />

      <AchievementPageTabBar activeTab={activeTab} onTabChange={setActiveTab} />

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

      <ul className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pb-4" role="tabpanel">
        {visibleAchievements.length === 0 ? (
          <li className="rounded-sm border border-stone-700/60 bg-stone-950/30 px-4 py-6 text-center text-sm text-stone-500">
            {hideCompleted ? 'No incomplete achievements to show.' : 'No achievements in this tab.'}
          </li>
        ) : (
          visibleAchievements.map((achievement) => (
            <li key={achievement.id}>
              <AchievementCard
                achievement={achievement}
                progress={getAchievementProgress(
                  achievement,
                  achievementsState,
                  progressContext,
                )}
              />
            </li>
          ))
        )}
      </ul>
    </section>
  )
}
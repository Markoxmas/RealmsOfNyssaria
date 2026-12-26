import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { QuestAssignmentRow } from '@/components/quests/QuestAssignmentRow'
import { QuestLoreBlocks } from '@/components/quests/QuestLoreBlocks'
import { QuestPagePager } from '@/components/quests/QuestPagePager'
import { QuestRewardList } from '@/components/quests/QuestRewardList'
import { defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { selectCharacter } from '@/features/character/characterSlice'
import { completeQuest } from '@/features/quests/completeQuest'
import { createTaskFromQuestAssignment } from '@/features/quests/createTaskFromQuestAssignment'
import { questAccepted } from '@/features/quests/questAccepted'
import { selectQuestEntry } from '@/features/quests/questsSlice'
import { selectInventorySlots } from '@/features/inventory/inventorySlice'
import { selectProfessionLevel } from '@/features/professions/professionsSlice'
import { areQuestAssignmentsComplete } from '@/lib/quests/areQuestAssignmentsComplete'
import { canCreateQuestAssignmentTask } from '@/lib/quests/canCreateQuestAssignmentTask'
import {
  getQuestDetailDefaultPageIndex,
  getQuestPagerPageCount,
  isQuestDetailPageIndex,
} from '@/lib/quests/getQuestDetailDefaultPageIndex'
import { getQuestAssignmentProgress } from '@/lib/quests/getQuestAssignmentProgress'

export function QuestPage() {
  const { questId } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const slots = useAppSelector(selectInventorySlots)
  const character = useAppSelector(selectCharacter)
  const professionLevels = useAppSelector((state) =>
    Object.fromEntries(
      defaultProfessionsConfig.professions.map((profession) => [
        profession.id,
        selectProfessionLevel(state, profession.id),
      ]),
    ),
  )
  const entry = useAppSelector((state) =>
    questId ? selectQuestEntry(state, questId) : undefined,
  )

  const quest = questId ? defaultQuestsById[questId] : undefined
  const status = entry?.status
  const lorePageCount = quest?.lore?.length ?? 0
  const pageCount = getQuestPagerPageCount(lorePageCount)
  const defaultPageIndex = getQuestDetailDefaultPageIndex({
    lorePageCount,
    status,
  })

  const [pageIndex, setPageIndex] = useState(defaultPageIndex)

  useEffect(() => {
    setPageIndex(defaultPageIndex)
  }, [questId, defaultPageIndex])

  if (!questId || !quest) {
    return <Navigate to="/quests" replace />
  }

  const resolvedQuestId = questId
  const showingDetail = isQuestDetailPageIndex(pageIndex, lorePageCount)
  const canComplete =
    status === 'ongoing' &&
    areQuestAssignmentsComplete({
      quest,
      entry,
      slots,
    })

  function handleAccept() {
    dispatch(questAccepted({ questId: resolvedQuestId }))
  }

  function handleComplete() {
    dispatch(completeQuest(resolvedQuestId))
  }

  function handleCreateTask(assignmentIndex: number) {
    const queued = dispatch(
      createTaskFromQuestAssignment({
        questId: resolvedQuestId,
        assignmentIndex,
      }),
    )

    if (queued) {
      navigate('/tasks')
    }
  }

  function handleReadStory() {
    setPageIndex(0)
  }

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <div>
        <Link
          to="/quests"
          className="text-sm text-stone-400 transition-colors hover:text-amber-100"
        >
          ← Quests
        </Link>
        <h1 className="mt-2 font-serif text-2xl text-amber-50 md:text-3xl">{quest.title}</h1>
        {status === 'completed' ? (
          <p className="mt-1 text-sm text-emerald-400/90">Completed</p>
        ) : null}
      </div>

      <QuestPagePager
        pageIndex={pageIndex}
        pageCount={pageCount}
        onPrevious={() => setPageIndex((current) => Math.max(0, current - 1))}
        onNext={() => setPageIndex((current) => Math.min(pageCount - 1, current + 1))}
      />

      {!showingDetail && quest.lore ? (
        <QuestLoreBlocks page={quest.lore[pageIndex]!} />
      ) : null}

      {showingDetail ? (
        <>
          <div className="flex flex-col gap-3">
            {quest.description.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-stone-300">
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <h2 className="mb-2 text-xs tracking-wide text-stone-500 uppercase">Assignments</h2>
            <ul className="flex flex-col gap-2">
              {quest.assignments.map((assignment, assignmentIndex) => {
                const current = getQuestAssignmentProgress({
                  assignment,
                  entry,
                  slots,
                })
                const canCreate = canCreateQuestAssignmentTask({
                  assignment,
                  entry,
                  slots,
                  professionLevels,
                  characterHp: character.hp,
                })

                return (
                  <QuestAssignmentRow
                    key={`${assignment.type}-${assignment.targetId}-${assignment.description}`}
                    assignment={assignment}
                    current={current}
                    showCreateTask={status === 'ongoing'}
                    createTaskDisabled={!canCreate}
                    onCreateTask={() => handleCreateTask(assignmentIndex)}
                  />
                )
              })}
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-xs tracking-wide text-stone-500 uppercase">Rewards</h2>
            <QuestRewardList rewards={quest.rewards} exp={quest.exp} />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {lorePageCount > 0 && status !== undefined ? (
              <button
                type="button"
                onClick={handleReadStory}
                className="rounded-sm border border-stone-600/60 bg-stone-900/50 px-4 py-2 text-sm text-stone-200 transition-colors hover:bg-stone-800/60"
              >
                Read story
              </button>
            ) : null}

            {status === undefined ? (
              <button
                type="button"
                onClick={handleAccept}
                className="rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50"
              >
                Accept
              </button>
            ) : null}

            {status === 'ongoing' ? (
              <button
                type="button"
                disabled={!canComplete}
                onClick={handleComplete}
                className="rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50 disabled:cursor-not-allowed disabled:border-stone-700 disabled:bg-stone-900/40 disabled:text-stone-500"
              >
                Complete
              </button>
            ) : null}
          </div>
        </>
      ) : null}
    </section>
  )
}
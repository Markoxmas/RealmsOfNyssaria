import { Link, Navigate, useParams } from 'react-router-dom'
import { QuestAssignmentRow } from '@/components/quests/QuestAssignmentRow'
import { QuestRewardList } from '@/components/quests/QuestRewardList'
import { defaultQuestsById } from '@/config/default/quests'

export function QuestPage() {
  const { questId } = useParams()

  if (!questId) {
    return <Navigate to="/quests" replace />
  }

  const quest = defaultQuestsById[questId]
  if (!quest) {
    return <Navigate to="/quests" replace />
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
      </div>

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
          {quest.assignments.map((assignment) => (
            <QuestAssignmentRow
              key={`${assignment.type}-${assignment.targetId}-${assignment.description}`}
              assignment={assignment}
            />
          ))}
        </ul>
      </div>

      <div>
        <h2 className="mb-2 text-xs tracking-wide text-stone-500 uppercase">Rewards</h2>
        <QuestRewardList rewards={quest.rewards} exp={quest.exp} />
      </div>

      <div>
        <button
          type="button"
          className="rounded-sm border border-amber-700/60 bg-amber-900/40 px-4 py-2 text-sm text-amber-50 transition-colors hover:bg-amber-800/50"
        >
          Accept
        </button>
      </div>
    </section>
  )
}

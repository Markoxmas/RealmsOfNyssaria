import { Link } from 'react-router-dom'
import { BookOfKnowledgeEntryLink } from '@/components/bookOfKnowledge/BookOfKnowledgeEntryLink'
import { BookOfKnowledgeSectionHeading } from '@/components/bookOfKnowledge/BookOfKnowledgeSectionHeading'
import type { QuestKnowledgeEntry } from '@/types/bookOfKnowledge/questKnowledge'

type QuestKnowledgeDetailProps = {
  entry: QuestKnowledgeEntry
}

export function questKnowledgeListSubtitle(entry: QuestKnowledgeEntry): string {
  return `${entry.exp} character exp · ${entry.assignments.length} objectives`
}

export function QuestKnowledgeDetail({ entry }: QuestKnowledgeDetailProps) {
  return (
    <>
      <div className="flex flex-col gap-2 text-stone-300">
        {entry.loreText.length > 0
          ? entry.loreText.map((paragraph, index) => (
              <p key={`lore-${index}`}>{paragraph}</p>
            ))
          : entry.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>

      <BookOfKnowledgeSectionHeading title="Objectives">
        <ul className="flex flex-col gap-2">
          {entry.assignments.map((assignment) => (
            <li key={`${assignment.type}-${assignment.targetId}`}>
              {assignment.description} ({assignment.amount})
              <span className="text-stone-500"> — </span>
              <BookOfKnowledgeEntryLink tab={assignment.bookTab} entryId={assignment.bookLinkId}>
                {assignment.targetLabel}
              </BookOfKnowledgeEntryLink>
            </li>
          ))}
        </ul>
      </BookOfKnowledgeSectionHeading>

      <BookOfKnowledgeSectionHeading title="Rewards">
        <ul className="flex flex-col gap-1">
          {entry.rewards.map((reward) => (
            <li key={reward.itemId}>
              {reward.amount}×{' '}
              <BookOfKnowledgeEntryLink tab={reward.itemTab} entryId={reward.itemId}>
                {reward.itemName}
              </BookOfKnowledgeEntryLink>
            </li>
          ))}
          <li className="text-stone-400">{entry.exp} character experience</li>
        </ul>
      </BookOfKnowledgeSectionHeading>

      <p className="mt-3">
        <Link
          to={`/quests/${entry.id}`}
          className="text-sm text-amber-200/90 hover:text-amber-100"
        >
          Open quest page →
        </Link>
      </p>
    </>
  )
}

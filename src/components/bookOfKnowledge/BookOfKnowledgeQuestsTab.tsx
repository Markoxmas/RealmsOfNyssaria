import { BookOfKnowledgeCatalogTab } from '@/components/bookOfKnowledge/BookOfKnowledgeCatalogTab'
import { QuestKnowledgeDetail, questKnowledgeListSubtitle } from '@/components/bookOfKnowledge/QuestKnowledgeDetail'
import type { QuestKnowledgeEntry } from '@/types/bookOfKnowledge/questKnowledge'

type BookOfKnowledgeQuestsTabProps = {
  entries: QuestKnowledgeEntry[]
  selectedEntryId: string | null
}

export function BookOfKnowledgeQuestsTab({ entries, selectedEntryId }: BookOfKnowledgeQuestsTabProps) {
  return (
    <BookOfKnowledgeCatalogTab
      tabId="quests"
      selectedEntryId={selectedEntryId}
      description="Quest stories, objectives with cross-links, and rewards."
      searchLabel="Search quests"
      searchPlaceholder="Title, objective, monster, item…"
      emptyMessage="No quests match your search."
      notFoundMessage="Quest not found in the catalog."
      entries={entries}
      getListTitle={(entry) => entry.title}
      getListSubtitle={questKnowledgeListSubtitle}
      getDetailTitle={(entry) => entry.title}
      getDetailSubtitle={questKnowledgeListSubtitle}
      renderDetail={(entry) => <QuestKnowledgeDetail entry={entry} />}
    />
  )
}

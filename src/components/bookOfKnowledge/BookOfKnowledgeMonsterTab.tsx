import { BookOfKnowledgeCatalogTab } from '@/components/bookOfKnowledge/BookOfKnowledgeCatalogTab'
import {
  MonsterKnowledgeDetail,
  monsterKnowledgeListSubtitle,
} from '@/components/bookOfKnowledge/MonsterKnowledgeDetail'
import type { MonsterKnowledgeEntry } from '@/types/bookOfKnowledge/monsterKnowledge'

type BookOfKnowledgeMonsterTabProps = {
  entries: MonsterKnowledgeEntry[]
  selectedEntryId: string | null
}

export function BookOfKnowledgeMonsterTab({
  entries,
  selectedEntryId,
}: BookOfKnowledgeMonsterTabProps) {
  return (
    <BookOfKnowledgeCatalogTab
      tabId="monsters"
      selectedEntryId={selectedEntryId}
      description="Every monster from config with combat stats, drops, and map locations."
      searchLabel="Search monsters"
      searchPlaceholder="Name, level, drop, region, place…"
      emptyMessage="No monsters match your search."
      notFoundMessage="Monster not found in the catalog."
      entries={entries}
      getListTitle={(entry) => entry.name}
      getListSubtitle={monsterKnowledgeListSubtitle}
      getDetailTitle={(entry) => entry.name}
      getDetailSubtitle={monsterKnowledgeListSubtitle}
      renderDetail={(entry) => <MonsterKnowledgeDetail entry={entry} />}
    />
  )
}

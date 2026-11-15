import { BookOfKnowledgeCatalogTab } from '@/components/bookOfKnowledge/BookOfKnowledgeCatalogTab'
import { ItemKnowledgeDetail, itemKnowledgeListSubtitle } from '@/components/bookOfKnowledge/ItemKnowledgeDetail'
import type { ItemKnowledgeEntry } from '@/types/bookOfKnowledge/itemKnowledge'

type BookOfKnowledgeItemsTabProps = {
  entries: ItemKnowledgeEntry[]
  selectedEntryId: string | null
}

export function BookOfKnowledgeItemsTab({ entries, selectedEntryId }: BookOfKnowledgeItemsTabProps) {
  return (
    <BookOfKnowledgeCatalogTab
      tabId="items"
      selectedEntryId={selectedEntryId}
      description="Profession materials and quest items — stats and every configured source."
      searchLabel="Search items"
      searchPlaceholder="Name, profession, monster, place, quest…"
      emptyMessage="No items match your search."
      notFoundMessage="Item not found in the catalog."
      entries={entries}
      getListTitle={(entry) => entry.name}
      getListSubtitle={itemKnowledgeListSubtitle}
      getDetailTitle={(entry) => entry.name}
      getDetailSubtitle={itemKnowledgeListSubtitle}
      renderDetail={(entry) => <ItemKnowledgeDetail entry={entry} />}
    />
  )
}

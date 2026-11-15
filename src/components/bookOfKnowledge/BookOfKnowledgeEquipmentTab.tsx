import { BookOfKnowledgeCatalogTab } from '@/components/bookOfKnowledge/BookOfKnowledgeCatalogTab'
import {
  EquipmentKnowledgeDetail,
  equipmentKnowledgeListSubtitle,
} from '@/components/bookOfKnowledge/EquipmentKnowledgeDetail'
import type { EquipmentKnowledgeEntry } from '@/types/bookOfKnowledge/equipmentKnowledge'

type BookOfKnowledgeEquipmentTabProps = {
  entries: EquipmentKnowledgeEntry[]
  selectedEntryId: string | null
}

export function BookOfKnowledgeEquipmentTab({
  entries,
  selectedEntryId,
}: BookOfKnowledgeEquipmentTabProps) {
  return (
    <BookOfKnowledgeCatalogTab
      tabId="equipment"
      selectedEntryId={selectedEntryId}
      description="Gear stats, restrictions, and where each piece drops or is rewarded."
      searchLabel="Search equipment"
      searchPlaceholder="Name, rarity, slot, monster, quest…"
      emptyMessage="No equipment matches your search."
      notFoundMessage="Equipment not found in the catalog."
      entries={entries}
      getListTitle={(entry) => entry.name}
      getListSubtitle={equipmentKnowledgeListSubtitle}
      getDetailTitle={(entry) => entry.name}
      getDetailSubtitle={equipmentKnowledgeListSubtitle}
      renderDetail={(entry) => <EquipmentKnowledgeDetail entry={entry} />}
    />
  )
}

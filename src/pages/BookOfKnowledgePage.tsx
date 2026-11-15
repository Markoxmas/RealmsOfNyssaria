import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookOfKnowledgeEquipmentTab } from '@/components/bookOfKnowledge/BookOfKnowledgeEquipmentTab'
import { BookOfKnowledgeItemsTab } from '@/components/bookOfKnowledge/BookOfKnowledgeItemsTab'
import { BookOfKnowledgeMapTab } from '@/components/bookOfKnowledge/BookOfKnowledgeMapTab'
import { BookOfKnowledgeMonsterTab } from '@/components/bookOfKnowledge/BookOfKnowledgeMonsterTab'
import { BookOfKnowledgeProfessionsTab } from '@/components/bookOfKnowledge/BookOfKnowledgeProfessionsTab'
import { BookOfKnowledgeQuestsTab } from '@/components/bookOfKnowledge/BookOfKnowledgeQuestsTab'
import { BookOfKnowledgeTabBar } from '@/components/bookOfKnowledge/BookOfKnowledgeTabBar'
import { defaultCraftsById } from '@/config/default/loaders/crafting'
import { defaultDungeonsById } from '@/config/default/loaders/dungeons'
import { defaultItemsById, defaultItemsConfig } from '@/config/default/loaders/items'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { defaultMonstersById, defaultMonstersConfig } from '@/config/default/loaders/monsters'
import { defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { defaultQuestsConfig } from '@/config/default/loaders/quests'
import { buildBookOfKnowledgeCatalog } from '@/lib/bookOfKnowledge/buildBookOfKnowledgeCatalog'
import { parseBookOfKnowledgeEntry } from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'
import { parseBookOfKnowledgeTab } from '@/lib/bookOfKnowledge/parseBookOfKnowledgeTab'
import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

export function BookOfKnowledgePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = parseBookOfKnowledgeTab(searchParams.get('tab'))
  const selectedEntryId = parseBookOfKnowledgeEntry(searchParams.get('entry'))

  const catalog = useMemo(
    () =>
      buildBookOfKnowledgeCatalog({
        mapConfig: defaultMapConfig,
        tilesByPartId: defaultMapPartTilesById,
        monsters: defaultMonstersConfig.monsters,
        monstersById: defaultMonstersById,
        dungeonsById: defaultDungeonsById,
        professions: defaultProfessionsConfig.professions,
        craftsById: defaultCraftsById,
        items: defaultItemsConfig.items,
        itemsById: defaultItemsById,
        quests: defaultQuestsConfig.quests,
      }),
    [],
  )

  const handleTabChange = useCallback(
    (tabId: BookOfKnowledgeTabId) => {
      setSearchParams({ tab: tabId }, { replace: true })
    },
    [setSearchParams],
  )

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <div>
        <h1 className="font-serif text-2xl text-amber-50 md:text-3xl">Book of Knowledge</h1>
        <p className="mt-2 text-sm text-stone-400">
          Config-backed guides to the realm — stats, drops, recipes, and where to find them.
        </p>
      </div>

      <BookOfKnowledgeTabBar activeTab={activeTab} onTabChange={handleTabChange} />

      <div role="tabpanel">
        {activeTab === 'map' ? (
          <BookOfKnowledgeMapTab regions={catalog.mapRegions} selectedEntryId={selectedEntryId} />
        ) : null}
        {activeTab === 'monsters' ? (
          <BookOfKnowledgeMonsterTab
            entries={catalog.monsters}
            selectedEntryId={selectedEntryId}
          />
        ) : null}
        {activeTab === 'equipment' ? (
          <BookOfKnowledgeEquipmentTab
            entries={catalog.equipment}
            selectedEntryId={selectedEntryId}
          />
        ) : null}
        {activeTab === 'items' ? (
          <BookOfKnowledgeItemsTab entries={catalog.items} selectedEntryId={selectedEntryId} />
        ) : null}
        {activeTab === 'professions' ? (
          <BookOfKnowledgeProfessionsTab
            entries={catalog.professions}
            selectedEntryId={selectedEntryId}
          />
        ) : null}
        {activeTab === 'quests' ? (
          <BookOfKnowledgeQuestsTab entries={catalog.quests} selectedEntryId={selectedEntryId} />
        ) : null}
      </div>
    </section>
  )
}

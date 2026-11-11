import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookOfKnowledgeComingSoonTab } from '@/components/bookOfKnowledge/BookOfKnowledgeComingSoonTab'
import { BookOfKnowledgeMapTab } from '@/components/bookOfKnowledge/BookOfKnowledgeMapTab'
import { BookOfKnowledgeTabBar } from '@/components/bookOfKnowledge/BookOfKnowledgeTabBar'
import { defaultDungeonsById } from '@/config/default/loaders/dungeons'
import { defaultItemsById } from '@/config/default/loaders/items'
import { defaultMapConfig, defaultMapPartTilesById } from '@/config/default/loaders/map'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { defaultProfessionsConfig } from '@/config/default/loaders/professions'
import { defaultQuestsConfig } from '@/config/default/loaders/quests'
import { buildMapKnowledgeRegions } from '@/lib/bookOfKnowledge/buildMapKnowledgeRegions'
import { parseBookOfKnowledgeTab } from '@/lib/bookOfKnowledge/parseBookOfKnowledgeTab'
import type { BookOfKnowledgeTabId } from '@/types/bookOfKnowledge/bookOfKnowledgeTabId'

export function BookOfKnowledgePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = parseBookOfKnowledgeTab(searchParams.get('tab'))

  const mapRegions = useMemo(
    () =>
      buildMapKnowledgeRegions({
        mapConfig: defaultMapConfig,
        tilesByPartId: defaultMapPartTilesById,
        monstersById: defaultMonstersById,
        dungeonsById: defaultDungeonsById,
        professions: defaultProfessionsConfig.professions,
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
          Config-backed guides to the realm — where to go, what to fight, and what to gather.
        </p>
      </div>

      <BookOfKnowledgeTabBar activeTab={activeTab} onTabChange={handleTabChange} />

      <div role="tabpanel">
        {activeTab === 'map' ? (
          <BookOfKnowledgeMapTab regions={mapRegions} />
        ) : (
          <BookOfKnowledgeComingSoonTab tabId={activeTab} />
        )}
      </div>
    </section>
  )
}

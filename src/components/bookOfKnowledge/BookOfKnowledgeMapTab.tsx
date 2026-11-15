import { useMemo, useState } from 'react'
import { BookOfKnowledgeDetailView } from '@/components/bookOfKnowledge/BookOfKnowledgeDetailView'
import { BookOfKnowledgeListRow } from '@/components/bookOfKnowledge/BookOfKnowledgeListRow'
import { BookOfKnowledgeSearchField } from '@/components/bookOfKnowledge/BookOfKnowledgeSearchField'
import {
  MapKnowledgeRegionDetail,
  mapRegionListSubtitle,
} from '@/components/bookOfKnowledge/MapKnowledgeRegionDetail'
import { filterMapKnowledgeRegions } from '@/lib/bookOfKnowledge/filterMapKnowledgeRegions'
import type { MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'

type BookOfKnowledgeMapTabProps = {
  regions: MapKnowledgeRegion[]
  selectedEntryId: string | null
}

export function BookOfKnowledgeMapTab({ regions, selectedEntryId }: BookOfKnowledgeMapTabProps) {
  const [query, setQuery] = useState('')

  const filteredRegions = useMemo(
    () => filterMapKnowledgeRegions(regions, query),
    [regions, query],
  )

  const selectedRegion = selectedEntryId
    ? regions.find((region) => region.id === selectedEntryId)
    : undefined

  if (selectedEntryId) {
    if (!selectedRegion) {
      return (
        <BookOfKnowledgeDetailView title="Region not found" subtitle={selectedEntryId}>
          <p className="text-stone-500">This map region is not in the catalog.</p>
        </BookOfKnowledgeDetailView>
      )
    }

    return (
      <BookOfKnowledgeDetailView
        title={selectedRegion.name}
        subtitle={mapRegionListSubtitle(selectedRegion)}
      >
        <MapKnowledgeRegionDetail region={selectedRegion} />
      </BookOfKnowledgeDetailView>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-stone-400">
        Browse map regions alphabetically. Select a region to see its places and activities.
      </p>

      <BookOfKnowledgeSearchField
        label="Search regions and places"
        placeholder="Region, place, monster, item, profession, quest…"
        value={query}
        onChange={setQuery}
      />

      {filteredRegions.length === 0 ? (
        <p className="text-sm text-stone-500">No regions match your search.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {filteredRegions.map((region) => (
            <BookOfKnowledgeListRow
              key={region.id}
              tab="map"
              entryId={region.id}
              title={region.name}
              subtitle={mapRegionListSubtitle(region)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

import { useMemo, useState } from 'react'
import { MapKnowledgeRegionPanel } from '@/components/bookOfKnowledge/MapKnowledgeRegionPanel'
import { filterMapKnowledgeRegions } from '@/lib/bookOfKnowledge/filterMapKnowledgeRegions'
import type { MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'

type BookOfKnowledgeMapTabProps = {
  regions: MapKnowledgeRegion[]
}

export function BookOfKnowledgeMapTab({ regions }: BookOfKnowledgeMapTabProps) {
  const [query, setQuery] = useState('')

  const filteredRegions = useMemo(
    () => filterMapKnowledgeRegions(regions, query),
    [regions, query],
  )

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-stone-400">
        Browse map regions alphabetically. Expand a region to see places, gathering, fights, dungeons,
        bosses, and quests you can work on there.
      </p>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-wide text-stone-500">
          Search regions and places
        </span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Region, place, monster, item, profession, quest…"
          className="w-full rounded-sm border border-stone-700/70 bg-stone-950/60 px-3 py-2 text-sm text-stone-100 placeholder:text-stone-600 focus:border-amber-800/80 focus:outline-none focus:ring-1 focus:ring-amber-800/50"
        />
      </label>

      {filteredRegions.length === 0 ? (
        <p className="text-sm text-stone-500">No regions match your search.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredRegions.map((region) => (
            <MapKnowledgeRegionPanel key={region.id} region={region} />
          ))}
        </div>
      )}
    </div>
  )
}

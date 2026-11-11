import { useState } from 'react'
import { MapKnowledgePlaceCard } from '@/components/bookOfKnowledge/MapKnowledgePlaceCard'
import type { MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'

type MapKnowledgeRegionPanelProps = {
  region: MapKnowledgeRegion
}

export function MapKnowledgeRegionPanel({ region }: MapKnowledgeRegionPanelProps) {
  const [open, setOpen] = useState(false)

  const placeCount = region.places.length
  const activityCount = region.places.reduce((total, place) => {
    return (
      total +
      place.monsters.length +
      place.dungeons.length +
      (place.boss ? 1 : 0) +
      place.gatherEntries.length
    )
  }, 0)

  return (
    <div className="overflow-hidden rounded-sm border border-stone-700/70 bg-stone-950/40">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-stone-900/50"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-lg text-amber-50">{region.name}</span>
          <span className="mt-0.5 block text-sm text-stone-400">
            Map tile {region.mapRow + 1},{region.mapCol + 1} of {region.mapGridSize}×
            {region.mapGridSize}
            {' · '}
            {placeCount} {placeCount === 1 ? 'place' : 'places'}
            {activityCount > 0 ? ` · ${activityCount} activities` : ''}
          </span>
        </span>
        <span aria-hidden className="shrink-0 text-stone-400">
          {open ? '−' : '+'}
        </span>
      </button>

      {open ? (
        <div className="border-t border-stone-700/60 px-4 py-4">
          {region.places.length === 0 ? (
            <p className="text-sm text-stone-500">
              This region has no named places on the map yet. Explore the tiles to find content as
              it is added.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {region.places.map((place) => (
                <MapKnowledgePlaceCard key={`${place.partId}-${place.row}-${place.col}`} place={place} />
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}

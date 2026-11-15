import { MapKnowledgePlaceCard } from '@/components/bookOfKnowledge/MapKnowledgePlaceCard'
import type { MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'

type MapKnowledgeRegionDetailProps = {
  region: MapKnowledgeRegion
}

export function mapRegionListSubtitle(region: MapKnowledgeRegion): string {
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

  const parts = [
    `Map tile ${region.mapRow + 1},${region.mapCol + 1} of ${region.mapGridSize}×${region.mapGridSize}`,
    `${placeCount} ${placeCount === 1 ? 'place' : 'places'}`,
  ]

  if (activityCount > 0) {
    parts.push(`${activityCount} activities`)
  }

  return parts.join(' · ')
}

export function MapKnowledgeRegionDetail({ region }: MapKnowledgeRegionDetailProps) {
  return (
    <>
      <p className="text-stone-400">{mapRegionListSubtitle(region)}</p>

      {region.places.length === 0 ? (
        <p className="mt-4 text-stone-500">
          This region has no named places on the map yet. Explore the tiles to find content as it is
          added.
        </p>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {region.places.map((place) => (
            <MapKnowledgePlaceCard key={`${place.partId}-${place.row}-${place.col}`} place={place} />
          ))}
        </div>
      )}
    </>
  )
}

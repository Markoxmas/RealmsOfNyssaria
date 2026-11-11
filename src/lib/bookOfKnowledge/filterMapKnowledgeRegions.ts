import type { MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'

function regionSearchBlob(region: MapKnowledgeRegion): string {
  const placeParts = region.places.flatMap((place) => [
    place.placeName,
    ...place.monsters.map((m) => m.name),
    ...place.dungeons.map((d) => d.name),
    place.boss?.name ?? '',
    ...place.gatherEntries.map((g) => g.itemName),
    ...place.gatherEntries.map((g) => g.professionName),
    ...place.relatedQuests.map((q) => q.title),
  ])

  return [region.name, ...placeParts].join('\n').toLowerCase()
}

/** Keeps regions that match the query (name, places, monsters, items, quests, etc.). */
export function filterMapKnowledgeRegions(
  regions: MapKnowledgeRegion[],
  query: string,
): MapKnowledgeRegion[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) {
    return regions
  }

  return regions.filter((region) => regionSearchBlob(region).includes(normalized))
}

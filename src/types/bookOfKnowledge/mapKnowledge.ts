export type MapKnowledgeGatherEntry = {
  professionId: string
  professionName: string
  itemId: string
  itemName: string
}

export type MapKnowledgePlace = {
  partId: string
  row: number
  col: number
  placeName: string
  monsters: { id: string; name: string }[]
  dungeons: { id: string; name: string }[]
  boss?: { id: string; name: string }
  gatherEntries: MapKnowledgeGatherEntry[]
  relatedQuests: { id: string; title: string }[]
}

export type MapKnowledgeRegion = {
  id: string
  name: string
  mapRow: number
  mapCol: number
  mapGridSize: number
  places: MapKnowledgePlace[]
}

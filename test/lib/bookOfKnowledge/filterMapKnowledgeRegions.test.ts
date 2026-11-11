import { describe, expect, it } from 'vitest'
import { filterMapKnowledgeRegions } from '@/lib/bookOfKnowledge/filterMapKnowledgeRegions'
import type { MapKnowledgeRegion } from '@/types/bookOfKnowledge/mapKnowledge'

const sampleRegions: MapKnowledgeRegion[] = [
  {
    id: 'a',
    name: 'Alpha Woods',
    mapRow: 0,
    mapCol: 0,
    mapGridSize: 2,
    places: [
      {
        partId: 'a',
        row: 1,
        col: 1,
        placeName: 'Palm Forest',
        monsters: [],
        dungeons: [],
        gatherEntries: [
          {
            professionId: 'woodcutting',
            professionName: 'Woodcutting',
            itemId: 'palm-log',
            itemName: 'Palm Log',
          },
        ],
        relatedQuests: [],
      },
    ],
  },
  {
    id: 'b',
    name: 'Beta Depths',
    mapRow: 1,
    mapCol: 0,
    mapGridSize: 2,
    places: [],
  },
]

describe('filterMapKnowledgeRegions', () => {
  it('returns all regions when query is empty', () => {
    expect(filterMapKnowledgeRegions(sampleRegions, '')).toHaveLength(2)
  })

  it('matches place names and nested activity text', () => {
    expect(filterMapKnowledgeRegions(sampleRegions, 'palm').map((r) => r.id)).toEqual(['a'])
    expect(filterMapKnowledgeRegions(sampleRegions, 'woodcutting')).toHaveLength(1)
  })
})

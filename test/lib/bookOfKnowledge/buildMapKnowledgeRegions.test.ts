import { describe, expect, it } from 'vitest'
import { buildMapKnowledgeRegions } from '@/lib/bookOfKnowledge/buildMapKnowledgeRegions'

describe('buildMapKnowledgeRegions', () => {
  it('sorts regions and places by name', () => {
    const regions = buildMapKnowledgeRegions({
      mapConfig: {
        size: 2,
        tileGridSize: 10,
        backgroundAsset: 'parchmentAncient',
        parts: [
          { id: 'z-region', row: 0, col: 0, name: 'Zulu Zone' },
          { id: 'a-region', row: 1, col: 0, name: 'Alpha Area' },
        ],
      },
      tilesByPartId: {
        'a-region': [
          {
            asset: 'b',
            row: 0,
            col: 0,
            place: 'Beta Camp',
          },
          {
            asset: 'a',
            row: 1,
            col: 0,
            place: 'Alpha Camp',
          },
        ],
        'z-region': [],
      },
      monstersById: {},
      dungeonsById: {},
      professions: [],
      itemsById: {},
      quests: [],
    })

    expect(regions.map((r) => r.name)).toEqual(['Alpha Area', 'Zulu Zone'])
    expect(regions[0]?.places.map((p) => p.placeName)).toEqual(['Alpha Camp', 'Beta Camp'])
  })
})

import { describe, expect, it } from 'vitest'
import { buildBookOfKnowledgeCatalog } from '@/lib/bookOfKnowledge/buildBookOfKnowledgeCatalog'

describe('buildBookOfKnowledgeCatalog', () => {
  it('returns all catalog sections', () => {
    const catalog = buildBookOfKnowledgeCatalog({
      mapConfig: {
        size: 1,
        tileGridSize: 10,
        backgroundAsset: 'parchmentAncient',
        parts: [{ id: 'zone', row: 0, col: 0, name: 'Zone' }],
      },
      tilesByPartId: { zone: [] },
      monsters: [],
      monstersById: {},
      dungeonsById: {},
      professions: [],
      craftsById: {},
      items: [],
      itemsById: {},
      quests: [],
    })

    expect(catalog.mapRegions).toHaveLength(1)
    expect(catalog.monsters).toEqual([])
    expect(catalog.equipment).toEqual([])
    expect(catalog.items).toEqual([])
    expect(catalog.professions).toEqual([])
    expect(catalog.quests).toEqual([])
  })
})
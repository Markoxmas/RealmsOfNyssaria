import { describe, expect, it } from 'vitest'
import { buildItemKnowledgeEntries } from '@/lib/bookOfKnowledge/buildItemKnowledgeEntries'

const palmLog = {
  id: 'palm-log',
  name: 'Palm Log',
  icon: 'palmLog',
  type: 'profession' as const,
  subtype: 'woodcutting',
  duration: 1000,
  exp: 5,
  level: 2,
}

describe('buildItemKnowledgeEntries', () => {
  it('excludes equipment and includes gather metadata', () => {
    const entries = buildItemKnowledgeEntries({
      items: [
        palmLog,
        {
          id: 'ring',
          name: 'Ring',
          icon: 'ring',
          type: 'equipment',
          subtype: 'necklace',
          rarity: 'common',
          tier: 0,
          gemSlots: 0,
          gems: [],
          bonuses: [],
        },
      ],
      itemsById: { 'palm-log': palmLog },
      mapConfig: {
        size: 1,
        tileGridSize: 10,
        backgroundAsset: 'parchmentAncient',
        parts: [],
      },
      tilesByPartId: {},
      monsters: [],
      quests: [],
      professions: [
        {
          id: 'woodcutting',
          name: 'Woodcutting',
          kind: 'gather',
          maxLevel: 100,
          baseExp: 10,
          expConst: 1.1,
          items: ['palm-log'],
        },
      ],
      craftsById: {},
      dungeonsById: {},
    })

    expect(entries).toHaveLength(1)
    expect(entries[0]?.gatherLevel).toBe(2)
    expect(entries[0]?.professionName).toBe('Woodcutting')
  })
})
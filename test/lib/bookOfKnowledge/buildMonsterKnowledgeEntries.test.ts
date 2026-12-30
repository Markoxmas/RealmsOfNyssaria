import { describe, expect, it } from 'vitest'
import { buildMonsterKnowledgeEntries } from '@/lib/bookOfKnowledge/buildMonsterKnowledgeEntries'

describe('buildMonsterKnowledgeEntries', () => {
  it('sorts monsters by name and attaches drops and locations', () => {
    const entries = buildMonsterKnowledgeEntries({
      monsters: [
        {
          id: 'z-b',
          name: 'Zebra',
          image: 'zebra',
          level: 2,
          hp: 20,
          atk: 2,
          lowAtk: 1,
          highAtk: 1,
          skills: ['crushing-blow'],
          lowGold: 0,
          highGold: 1,
          exp: 5,
          drops: [{ id: 'ring', dropRate: 0.1 }],
        },
        {
          id: 'a-a',
          name: 'Ape',
          image: 'ape',
          level: 1,
          hp: 10,
          atk: 1,
          lowAtk: 1,
          highAtk: 1,
          skills: ['crushing-blow'],
          lowGold: 0,
          highGold: 0,
          exp: 1,
        },
      ],
      itemsById: {
        ring: {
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
      },
      mapConfig: {
        size: 1,
        tileGridSize: 10,
        backgroundAsset: 'parchmentAncient',
        parts: [{ id: 'zone', row: 0, col: 0, name: 'Zone' }],
      },
      tilesByPartId: {
        zone: [
          {
            asset: 'hut',
            row: 0,
            col: 0,
            place: 'Camp',
            monsterBattle: ['a-a'],
          },
        ],
      },
      dungeonsById: {},
    })

    expect(entries.map((entry) => entry.name)).toEqual(['Ape', 'Zebra'])
    expect(entries[1]?.drops[0]?.itemTab).toBe('equipment')
    expect(entries[0]?.locations[0]?.placeName).toBe('Camp')
  })
})
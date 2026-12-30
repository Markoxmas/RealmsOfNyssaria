import { describe, expect, it } from 'vitest'
import { buildEquipmentKnowledgeEntries } from '@/lib/bookOfKnowledge/buildEquipmentKnowledgeEntries'

const ring = {
  id: 'ring',
  name: 'Ring',
  icon: 'ring',
  type: 'equipment' as const,
  subtype: 'necklace' as const,
  rarity: 'uncommon' as const,
  tier: 1,
  gemSlots: 0,
  gems: [],
  bonuses: [],
}

describe('buildEquipmentKnowledgeEntries', () => {
  it('includes only equipment with monster drop sources', () => {
    const entries = buildEquipmentKnowledgeEntries({
      items: [
        ring,
        {
          id: 'palm-log',
          name: 'Palm Log',
          icon: 'palmLog',
          type: 'profession',
          subtype: 'woodcutting',
        },
      ],
      itemsById: { ring },
      mapConfig: {
        size: 1,
        tileGridSize: 10,
        backgroundAsset: 'parchmentAncient',
        parts: [],
      },
      tilesByPartId: {},
      monsters: [
        {
          id: 'monkey',
          name: 'Monkey',
          image: 'monkey',
          level: 1,
          hp: 1,
          atk: 1,
          lowAtk: 1,
          highAtk: 1,
          skills: ['crushing-blow'],
          lowGold: 0,
          highGold: 0,
          exp: 0,
          drops: [{ id: 'ring', dropRate: 0.2 }],
        },
      ],
      quests: [],
      professions: [],
      craftsById: {},
      dungeonsById: {},
    })

    expect(entries).toHaveLength(1)
    expect(entries[0]?.sources[0]?.kind).toBe('monster-drop')
  })
})
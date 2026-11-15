import { describe, expect, it } from 'vitest'
import { buildProfessionKnowledgeEntries } from '@/lib/bookOfKnowledge/buildProfessionKnowledgeEntries'

describe('buildProfessionKnowledgeEntries', () => {
  it('builds gather item lists and craft recipe details', () => {
    const entries = buildProfessionKnowledgeEntries({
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
        {
          id: 'smithing',
          name: 'Smithing',
          kind: 'craft',
          maxLevel: 50,
          baseExp: 20,
          expConst: 1.05,
          items: ['make-bar'],
        },
      ],
      craftsById: {
        'make-bar': {
          id: 'make-bar',
          level: 3,
          duration: 4000,
          exp: 8,
          materials: [{ id: 'palm-log', amount: 2 }],
          output: [{ id: 'sand-bar', amount: 1 }],
        },
      },
      itemsById: {
        'palm-log': {
          id: 'palm-log',
          name: 'Palm Log',
          icon: 'palmLog',
          type: 'profession',
          subtype: 'woodcutting',
        },
        'sand-bar': {
          id: 'sand-bar',
          name: 'Sand Bar',
          icon: 'sandBar',
          type: 'profession',
          subtype: 'smithing',
        },
      },
    })

    const woodcutting = entries.find((entry) => entry.id === 'woodcutting')
    const smithing = entries.find((entry) => entry.id === 'smithing')

    expect(woodcutting?.gatherItems[0]?.itemName).toBe('Palm Log')
    expect(smithing?.craftRecipes[0]?.materials[0]?.amount).toBe(2)
  })
})
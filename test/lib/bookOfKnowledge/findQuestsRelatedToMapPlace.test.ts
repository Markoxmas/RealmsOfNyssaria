import { describe, expect, it } from 'vitest'
import { findQuestsRelatedToMapPlace } from '@/lib/bookOfKnowledge/findQuestsRelatedToMapPlace'

describe('findQuestsRelatedToMapPlace', () => {
  it('links gather and kill objectives to place activities', () => {
    const quests = [
      {
        id: 'timber',
        title: 'Timber',
        description: [],
        assignments: [{ type: 'gather' as const, description: '', targetId: 'palm-log', amount: 1 }],
        rewards: [],
        exp: 0,
      },
      {
        id: 'monkeys',
        title: 'Monkeys',
        description: [],
        assignments: [{ type: 'kill' as const, description: '', targetId: 'monkey', amount: 1 }],
        rewards: [],
        exp: 0,
      },
      {
        id: 'tokens',
        title: 'Tokens',
        description: [],
        assignments: [
          { type: 'collect' as const, description: '', targetId: 'monkey-token', amount: 1 },
        ],
        rewards: [],
        exp: 0,
      },
    ]

    const related = findQuestsRelatedToMapPlace(
      {
        asset: 'hut',
        row: 1,
        col: 1,
        place: 'Hut',
        items: ['palm-log'],
        monsterBattle: ['monkey'],
      },
      quests,
      {
        monkey: {
          id: 'monkey',
          name: 'Monkey',
          image: 'monkey',
          level: 1,
          hp: 1,
          atk: 1,
          skills: ['crushing-blow'],
          lowAtk: 1,
          highAtk: 1,
          lowGold: 0,
          highGold: 0,
          exp: 0,
          drops: [{ id: 'monkey-token', dropRate: 1 }],
        },
      },
      {},
    )

    expect(related.map((q) => q.id).sort()).toEqual(['monkeys', 'timber', 'tokens'])
  })
})

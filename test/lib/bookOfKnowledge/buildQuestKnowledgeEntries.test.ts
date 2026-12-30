import { describe, expect, it } from 'vitest'
import { buildQuestKnowledgeEntries } from '@/lib/bookOfKnowledge/buildQuestKnowledgeEntries'

describe('buildQuestKnowledgeEntries', () => {
  it('resolves assignment labels and book tabs', () => {
    const entries = buildQuestKnowledgeEntries({
      quests: [
        {
          id: 'hunt',
          title: 'Hunt',
          description: ['Story'],
          assignments: [
            { type: 'kill', description: 'Kill monkeys', targetId: 'monkey', amount: 5 },
            { type: 'craft', description: 'Craft bars', targetId: 'make-bar', amount: 1 },
          ],
          rewards: [
            { id: 'ring', amount: 1 },
            { id: 'palm-log', amount: 3 },
          ],
          exp: 50,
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
      monstersById: {
        monkey: {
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
        },
      },
      craftsById: {
        'make-bar': {
          id: 'make-bar',
          level: 1,
          duration: 1000,
          exp: 1,
          materials: [],
          output: [{ id: 'sand-bar', amount: 1 }],
        },
      },
      professions: [
        {
          id: 'smithing',
          name: 'Smithing',
          kind: 'craft',
          maxLevel: 100,
          baseExp: 10,
          expConst: 1.1,
          items: ['make-bar'],
        },
      ],
    })

    const quest = entries[0]
    expect(quest?.assignments[0]?.bookTab).toBe('monsters')
    expect(quest?.assignments[0]?.targetLabel).toBe('Monkey')
    expect(quest?.assignments[1]?.targetLabel).toBe('Sand Bar')
    expect(quest?.rewards[0]?.itemTab).toBe('equipment')
  })
})
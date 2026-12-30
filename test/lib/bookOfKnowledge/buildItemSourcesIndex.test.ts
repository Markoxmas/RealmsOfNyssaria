import { describe, expect, it } from 'vitest'
import { buildItemSourcesIndex } from '@/lib/bookOfKnowledge/buildItemSourcesIndex'

const palmLog = {
  id: 'palm-log',
  name: 'Palm Log',
  icon: 'palmLog',
  type: 'profession' as const,
  subtype: 'woodcutting',
  duration: 1000,
  exp: 5,
  level: 1,
}

describe('buildItemSourcesIndex', () => {
  it('indexes monster drops, gather places, quest rewards, and craft outputs', () => {
    const index = buildItemSourcesIndex({
      mapConfig: {
        size: 1,
        tileGridSize: 10,
        backgroundAsset: 'parchmentAncient',
        parts: [{ id: 'woods', row: 0, col: 0, name: 'Woods' }],
      },
      tilesByPartId: {
        woods: [
          {
            asset: 'palm',
            row: 1,
            col: 1,
            place: 'Palm Forest',
            items: ['palm-log'],
          },
        ],
      },
      monsters: [
        {
          id: 'monkey',
          name: 'Monkey',
          image: 'monkey',
          level: 1,
          hp: 10,
          atk: 1,
          lowAtk: 1,
          highAtk: 1,
          skills: ['crushing-blow'],
          lowGold: 0,
          highGold: 0,
          exp: 0,
          drops: [{ id: 'token', dropRate: 0.5 }],
        },
      ],
      quests: [
        {
          id: 'q1',
          title: 'Reward quest',
          description: [],
          assignments: [],
          rewards: [{ id: 'token', amount: 2 }],
          exp: 0,
        },
      ],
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
          maxLevel: 100,
          baseExp: 10,
          expConst: 1.1,
          items: ['make-bar'],
        },
      ],
      craftsById: {
        'make-bar': {
          id: 'make-bar',
          level: 1,
          duration: 2000,
          exp: 3,
          materials: [{ id: 'palm-log', amount: 1 }],
          output: [{ id: 'sand-bar', amount: 1 }],
        },
      },
      itemsById: {
        'palm-log': palmLog,
        token: {
          id: 'token',
          name: 'Token',
          icon: 'token',
          type: 'quest',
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

    expect(index.token?.map((source) => source.kind).sort()).toEqual(['monster-drop', 'quest-reward'])
    expect(index['palm-log']?.[0]?.kind).toBe('gather')
    expect(index['sand-bar']?.[0]?.kind).toBe('craft')
  })
})
import { describe, expect, it } from 'vitest'
import { buildMonsterLocationIndex } from '@/lib/bookOfKnowledge/buildMonsterLocationIndex'

describe('buildMonsterLocationIndex', () => {
  it('indexes field, boss, and dungeon placements', () => {
    const index = buildMonsterLocationIndex({
      mapConfig: {
        size: 1,
        tileGridSize: 10,
        backgroundAsset: 'parchmentAncient',
        parts: [{ id: 'part-a', row: 0, col: 0, name: 'Part A' }],
      },
      tilesByPartId: {
        'part-a': [
          {
            asset: 'hut',
            row: 1,
            col: 1,
            place: 'Camp',
            monsterBattle: ['wolf'],
            boss: 'dragon',
            dungeons: ['cave'],
          },
        ],
      },
      dungeonsById: {
        cave: { id: 'cave', name: 'Cave', monsters: ['bat'] },
      },
    })

    expect(index.wolf?.[0]?.kind).toBe('battle')
    expect(index.dragon?.[0]?.kind).toBe('boss')
    expect(index.bat?.[0]?.kind).toBe('dungeon')
  })
})

import { describe, expect, it } from 'vitest'
import { getFightableMonsterIdsAtMapTile } from '@/lib/bookOfKnowledge/getFightableMonsterIdsAtMapTile'

describe('getFightableMonsterIdsAtMapTile', () => {
  it('merges field, boss, and dungeon monsters', () => {
    const ids = getFightableMonsterIdsAtMapTile(
      {
        asset: 'castle',
        row: 0,
        col: 0,
        place: 'Test',
        monsterBattle: ['monkey'],
        boss: 'dragon',
        dungeons: ['castle-of-dungeons'],
      },
      {
        'castle-of-dungeons': {
          id: 'castle-of-dungeons',
          name: 'Castle',
          monsters: ['pirate', 'pirate'],
        },
      },
    )

    expect(ids.sort()).toEqual(['dragon', 'monkey', 'pirate'])
  })
})

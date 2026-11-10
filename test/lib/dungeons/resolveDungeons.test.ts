import { describe, expect, it } from 'vitest'
import { resolveDungeons } from '@/lib/dungeons/resolveDungeons'
import type { Dungeon } from '@/types/dungeons/dungeon'

const castle: Dungeon = {
  id: 'castle-of-dungeons',
  name: 'Castle of Dungeons',
  monsters: ['monkey', 'pirate'],
}

const caves: Dungeon = {
  id: 'crystal-caves',
  name: 'Crystal Caves',
  monsters: ['monkey'],
}

const dungeonsById: Record<string, Dungeon> = {
  'castle-of-dungeons': castle,
  'crystal-caves': caves,
}

describe('resolveDungeons', () => {
  it('returns dungeons in id order when all ids exist', () => {
    expect(resolveDungeons(['crystal-caves', 'castle-of-dungeons'], dungeonsById)).toEqual([
      caves,
      castle,
    ])
  })

  it('omits unknown dungeon ids', () => {
    expect(resolveDungeons(['castle-of-dungeons', 'missing', 'crystal-caves'], dungeonsById)).toEqual(
      [castle, caves],
    )
  })

  it('returns an empty array when no ids are provided', () => {
    expect(resolveDungeons([], dungeonsById)).toEqual([])
  })
})

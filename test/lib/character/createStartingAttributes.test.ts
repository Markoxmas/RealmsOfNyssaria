import { describe, expect, it } from 'vitest'
import { createStartingAttributes } from '@/lib/character/createStartingAttributes'
import { getGameClass } from '@/lib/character/getGameClass'

describe('createStartingAttributes', () => {
  it('sets each attribute from the class starting block', () => {
    const gameClass = getGameClass('warrior')
    expect(createStartingAttributes('warrior')).toEqual({
      str: gameClass.starting.str,
      sta: gameClass.starting.sta,
      int: gameClass.starting.int,
      dex: gameClass.starting.dex,
    })
  })
})
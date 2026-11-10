import { describe, expect, it } from 'vitest'
import { createStartingAttributes } from '@/lib/character/createStartingAttributes'
import { startingAttributeValue } from '@/lib/character/startingAttributeValue'

describe('createStartingAttributes', () => {
  it('sets each attribute to the starting value', () => {
    expect(createStartingAttributes()).toEqual({
      str: startingAttributeValue,
      sta: startingAttributeValue,
      int: startingAttributeValue,
      dex: startingAttributeValue,
    })
  })
})

import { describe, expect, it } from 'vitest'
import { createShopInstanceId } from '@/lib/shops/createShopInstanceId'

describe('createShopInstanceId', () => {
  it('joins part id and tile coordinates', () => {
    expect(createShopInstanceId('verdant-marches', 2, 3)).toBe('verdant-marches:2:3')
  })
})

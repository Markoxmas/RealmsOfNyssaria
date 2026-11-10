import { describe, expect, it } from 'vitest'
import { isOptionalAttributeStat } from '@/lib/items/isOptionalAttributeStat'

describe('isOptionalAttributeStat', () => {
  it('allows undefined or non-negative integers', () => {
    expect(isOptionalAttributeStat(undefined)).toBe(true)
    expect(isOptionalAttributeStat(0)).toBe(true)
    expect(isOptionalAttributeStat(12)).toBe(true)
  })

  it('rejects negative or fractional numbers', () => {
    expect(isOptionalAttributeStat(-1)).toBe(false)
    expect(isOptionalAttributeStat(1.5)).toBe(false)
  })
})

import { describe, expect, it } from 'vitest'
import { isProfessionKind } from '@/lib/professions/isProfessionKind'

describe('isProfessionKind', () => {
  it('accepts gather and craft kinds', () => {
    expect(isProfessionKind('gather')).toBe(true)
    expect(isProfessionKind('craft')).toBe(true)
  })

  it('rejects other strings', () => {
    expect(isProfessionKind('combat')).toBe(false)
  })
})

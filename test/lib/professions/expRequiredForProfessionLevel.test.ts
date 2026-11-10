import { describe, expect, it } from 'vitest'
import { expRequiredForLevel } from '@/lib/character/expRequiredForLevel'
import { expRequiredForProfessionLevel } from '@/lib/professions/expRequiredForProfessionLevel'

describe('expRequiredForProfessionLevel', () => {
  it('delegates to the character level exp curve', () => {
    expect(expRequiredForProfessionLevel(100, 1.1, 1)).toBe(expRequiredForLevel(100, 1.1, 1))
  })
})

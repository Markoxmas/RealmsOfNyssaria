import { describe, expect, it } from 'vitest'
import { createInitialProfessionProgress } from '@/lib/professions/createInitialProfessionProgress'

describe('createInitialProfessionProgress', () => {
  it('starts at level 1 with zero experience', () => {
    expect(createInitialProfessionProgress()).toEqual({ level: 1, exp: 0 })
  })
})

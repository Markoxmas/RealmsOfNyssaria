import { describe, expect, it } from 'vitest'
import { persistEnabled } from '@/app/persistEnabled'

describe('persistEnabled', () => {
  it('is disabled in the default developer configuration', () => {
    expect(persistEnabled).toBe(false)
  })
})

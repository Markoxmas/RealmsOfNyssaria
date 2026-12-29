import { describe, expect, it } from 'vitest'
import { sanitizeOwnedMountIds } from '@/lib/mounts/sanitizeOwnedMountIds'

const known = new Set(['a', 'b'])

describe('sanitizeOwnedMountIds', () => {
  it('filters unknown ids and deduplicates', () => {
    expect(sanitizeOwnedMountIds(['a', 'c', 'a', 'b'], known)).toEqual(['a', 'b'])
  })

  it('returns an empty array for invalid input', () => {
    expect(sanitizeOwnedMountIds(undefined, known)).toEqual([])
  })
})
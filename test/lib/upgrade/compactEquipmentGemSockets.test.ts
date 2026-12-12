import { describe, expect, it } from 'vitest'
import { compactEquipmentGemSockets } from '@/lib/upgrade/compactEquipmentGemSockets'

describe('compactEquipmentGemSockets', () => {
  it('collects defined gems in socket order and drops holes', () => {
    const sparse: string[] = []
    sparse[0] = 'gem-a'
    sparse[2] = 'gem-c'

    expect(compactEquipmentGemSockets(sparse, 3)).toEqual(['gem-a', 'gem-c'])
  })
})
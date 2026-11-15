import { describe, expect, it } from 'vitest'
import { formatBookOfKnowledgeDuration } from '@/lib/bookOfKnowledge/formatBookOfKnowledgeDuration'

describe('formatBookOfKnowledgeDuration', () => {
  it('formats sub-second durations in milliseconds', () => {
    expect(formatBookOfKnowledgeDuration(500)).toBe('500ms')
  })

  it('formats whole seconds and fractional seconds', () => {
    expect(formatBookOfKnowledgeDuration(2000)).toBe('2s')
    expect(formatBookOfKnowledgeDuration(2500)).toBe('2.5s')
  })
})
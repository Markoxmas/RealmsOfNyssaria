import { describe, expect, it } from 'vitest'
import { parseBookOfKnowledgeTab } from '@/lib/bookOfKnowledge/parseBookOfKnowledgeTab'

describe('parseBookOfKnowledgeTab', () => {
  it('returns known tab ids', () => {
    expect(parseBookOfKnowledgeTab('monsters')).toBe('monsters')
  })

  it('defaults to map when missing or unknown', () => {
    expect(parseBookOfKnowledgeTab(null)).toBe('map')
    expect(parseBookOfKnowledgeTab('nope')).toBe('map')
  })
})

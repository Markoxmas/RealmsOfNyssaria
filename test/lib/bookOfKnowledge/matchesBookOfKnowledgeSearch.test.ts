import { describe, expect, it } from 'vitest'
import { filterBookOfKnowledgeEntries } from '@/lib/bookOfKnowledge/matchesBookOfKnowledgeSearch'

describe('filterBookOfKnowledgeEntries', () => {
  it('filters by searchText', () => {
    const entries = [
      { id: 'a', searchText: 'Alpha wolf forest' },
      { id: 'b', searchText: 'Beta mine' },
    ]

    expect(filterBookOfKnowledgeEntries(entries, 'wolf').map((e) => e.id)).toEqual(['a'])
  })
})

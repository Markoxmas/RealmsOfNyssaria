import { describe, expect, it } from 'vitest'
import {
  getBookOfKnowledgeHref,
  getMapPlaceTasksHref,
  parseBookOfKnowledgeEntry,
} from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'

describe('getBookOfKnowledgeHref', () => {
  it('builds tab-only links', () => {
    expect(getBookOfKnowledgeHref('map')).toBe('/book-of-knowledge?tab=map')
  })

  it('builds tab and entry query links', () => {
    expect(getBookOfKnowledgeHref('items', 'palm-log')).toBe(
      '/book-of-knowledge?tab=items&entry=palm-log',
    )
  })
})

describe('parseBookOfKnowledgeEntry', () => {
  it('returns trimmed entry ids', () => {
    expect(parseBookOfKnowledgeEntry('  monkey  ')).toBe('monkey')
  })

  it('returns null when missing or blank', () => {
    expect(parseBookOfKnowledgeEntry(null)).toBeNull()
    expect(parseBookOfKnowledgeEntry('   ')).toBeNull()
  })
})

describe('getMapPlaceTasksHref', () => {
  it('builds place task routes', () => {
    expect(getMapPlaceTasksHref('verdant-marches', 2, 3)).toBe(
      '/map/verdant-marches/place/2/3',
    )
  })
})

import { describe, expect, it } from 'vitest'
import {
  getBookOfKnowledgeHref,
  getMapPlaceTasksHref,
} from '@/lib/bookOfKnowledge/getBookOfKnowledgeHref'

describe('getBookOfKnowledgeHref', () => {
  it('builds tab query links', () => {
    expect(getBookOfKnowledgeHref('items', 'palm-log')).toBe(
      '/book-of-knowledge?tab=items#palm-log',
    )
  })
})

describe('getMapPlaceTasksHref', () => {
  it('builds place task routes', () => {
    expect(getMapPlaceTasksHref('verdant-marches', 2, 3)).toBe(
      '/map/verdant-marches/place/2/3',
    )
  })
})

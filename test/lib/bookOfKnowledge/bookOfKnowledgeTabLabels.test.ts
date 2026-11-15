import { describe, expect, it } from 'vitest'
import { bookOfKnowledgeTabLabel } from '@/lib/bookOfKnowledge/bookOfKnowledgeTabLabels'

describe('bookOfKnowledgeTabLabel', () => {
  it('returns UI labels for each tab id', () => {
    expect(bookOfKnowledgeTabLabel('monsters')).toBe('Monsters')
    expect(bookOfKnowledgeTabLabel('quests')).toBe('Quests')
  })
})
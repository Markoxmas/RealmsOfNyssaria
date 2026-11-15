import { describe, expect, it } from 'vitest'
import { findProfessionKnowledgeByEntryId } from '@/lib/bookOfKnowledge/findProfessionKnowledgeByEntryId'
import type { ProfessionKnowledgeEntry } from '@/types/bookOfKnowledge/professionKnowledge'

const entries: ProfessionKnowledgeEntry[] = [
  {
    id: 'smithing',
    name: 'Smithing',
    kind: 'craft',
    maxLevel: 100,
    baseExp: 10,
    expConst: 1.1,
    gatherItems: [],
    craftRecipes: [
      {
        craftId: 'sand-bar',
        level: 1,
        duration: 1000,
        exp: 5,
        materials: [],
        outputs: [],
      },
    ],
    searchText: 'smithing',
  },
]

describe('findProfessionKnowledgeByEntryId', () => {
  it('finds profession by id', () => {
    const result = findProfessionKnowledgeByEntryId('smithing', entries)
    expect(result?.kind).toBe('profession')
  })

  it('finds recipe by craft id', () => {
    const result = findProfessionKnowledgeByEntryId('sand-bar', entries)
    expect(result?.kind).toBe('recipe')
  })
})

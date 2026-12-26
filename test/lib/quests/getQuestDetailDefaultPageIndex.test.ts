import { describe, expect, it } from 'vitest'
import {
  getQuestDetailDefaultPageIndex,
  getQuestPagerPageCount,
  isQuestDetailPageIndex,
} from '@/lib/quests/getQuestDetailDefaultPageIndex'

describe('getQuestDetailDefaultPageIndex', () => {
  it('opens lore on page one for available quests', () => {
    expect(
      getQuestDetailDefaultPageIndex({ lorePageCount: 2, status: undefined }),
    ).toBe(0)
  })

  it('opens objectives page for ongoing and completed quests', () => {
    expect(
      getQuestDetailDefaultPageIndex({ lorePageCount: 2, status: 'ongoing' }),
    ).toBe(2)
    expect(
      getQuestDetailDefaultPageIndex({ lorePageCount: 2, status: 'completed' }),
    ).toBe(2)
  })

  it('uses a single page when there is no lore', () => {
    expect(getQuestPagerPageCount(0)).toBe(1)
    expect(
      getQuestDetailDefaultPageIndex({ lorePageCount: 0, status: undefined }),
    ).toBe(0)
    expect(isQuestDetailPageIndex(0, 0)).toBe(true)
  })
})
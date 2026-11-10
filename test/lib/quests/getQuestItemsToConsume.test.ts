import { describe, expect, it } from 'vitest'
import { defaultQuestsById } from '@/config/default/loaders/quests'
import { getQuestItemsToConsume } from '@/lib/quests/getQuestItemsToConsume'

describe('getQuestItemsToConsume', () => {
  it('maps collect assignments to item stacks to turn in', () => {
    const quest = defaultQuestsById['monkey-tokens']
    const items = getQuestItemsToConsume(quest)

    expect(items).toEqual([{ id: 'monkey-token', amount: 8 }])
  })

  it('returns empty array when quest has no collect assignments', () => {
    const quest = defaultQuestsById['pirate-trouble']

    expect(getQuestItemsToConsume(quest)).toEqual([])
  })
})

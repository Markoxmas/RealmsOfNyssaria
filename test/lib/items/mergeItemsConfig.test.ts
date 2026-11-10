import { describe, expect, it } from 'vitest'
import { mergeItemsConfig } from '@/lib/items/mergeItemsConfig'
import type { ProfessionItem, QuestItem } from '@/types/items/item'

describe('mergeItemsConfig', () => {
  it('flattens item lists into a single config', () => {
    const professionItem: ProfessionItem = {
      id: 'ore',
      name: 'Ore',
      icon: 'ore',
      type: 'profession',
      subtype: 'mining',
    }
    const questItem: QuestItem = {
      id: 'token',
      name: 'Token',
      icon: 'token',
      type: 'quest',
    }

    const config = mergeItemsConfig([[professionItem], [questItem]])

    expect(config.items).toHaveLength(2)
    expect(config.items.map((item) => item.id)).toEqual(['ore', 'token'])
  })

  it('throws when merged ids collide across packs', () => {
    const item: QuestItem = {
      id: 'dup',
      name: 'Dup',
      icon: 'dup',
      type: 'quest',
    }

    expect(() => mergeItemsConfig([[item], [item]])).toThrow('Merged item ids must be unique.')
  })
})

import { describe, expect, it } from 'vitest'
import { parseItemBaseFields } from '@/lib/items/parseItemBaseFields'

describe('parseItemBaseFields', () => {
  it('returns base fields for valid item objects', () => {
    expect(
      parseItemBaseFields({
        id: 'palm-log',
        name: 'Palm Log',
        icon: 'palmLog',
        maxStack: 99,
      }),
    ).toEqual({
      id: 'palm-log',
      name: 'Palm Log',
      icon: 'palmLog',
      maxStack: 99,
    })
  })

  it('returns null when required fields are missing or invalid', () => {
    expect(parseItemBaseFields({ id: '', name: 'X', icon: 'x' })).toBeNull()
    expect(parseItemBaseFields({ id: 'x', name: 'X', icon: 'x', maxStack: 0 })).toBeNull()
    expect(parseItemBaseFields(null)).toBeNull()
  })
})

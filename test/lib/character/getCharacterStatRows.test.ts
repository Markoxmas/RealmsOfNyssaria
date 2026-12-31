import { describe, expect, it } from 'vitest'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { getCharacterStatRows } from '@/lib/character/getCharacterStatRows'

describe('getCharacterStatRows', () => {
  it('uses subclass name as class when a subclass is chosen', () => {
    const character = createInitialCharacter()
    const rows = getCharacterStatRows(character)

    expect(rows.find((row) => row.label === 'Class')?.value).toBe('Dark Mage')
    expect(rows.find((row) => row.label === 'Subclass')).toBeUndefined()
    expect(rows.find((row) => row.label === 'Max HP')).toBeUndefined()
    expect(rows.find((row) => row.label === 'Max MP')).toBeUndefined()
    expect(rows.find((row) => row.label === 'ATK')?.value).toBe(String(character.atk))
    expect(rows.find((row) => row.label === 'Attack speed')?.value).toBeDefined()
  })

  it('shows base class name when no subclass is chosen', () => {
    const character = { ...createInitialCharacter(), subclassId: null }
    const rows = getCharacterStatRows(character)

    expect(rows.find((row) => row.label === 'Class')?.value).toBe('Mage')
  })
})
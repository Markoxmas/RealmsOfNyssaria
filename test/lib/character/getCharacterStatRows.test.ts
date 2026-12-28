import { describe, expect, it } from 'vitest'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { getCharacterStatRows } from '@/lib/character/getCharacterStatRows'

describe('getCharacterStatRows', () => {
  it('includes class and combat stats for display', () => {
    const character = createInitialCharacter()
    const rows = getCharacterStatRows(character)

    expect(rows.find((row) => row.label === 'Class')?.value).toBe('Mage')
    expect(rows.find((row) => row.label === 'Subclass')?.value).toBe('—')
    expect(rows.find((row) => row.label === 'ATK')?.value).toBe(String(character.atk))
  })

  it('shows the subclass name after a subclass is chosen', () => {
    const character = { ...createInitialCharacter(), subclassId: 'dark-mage' }
    const rows = getCharacterStatRows(character)

    expect(rows.find((row) => row.label === 'Subclass')?.value).toBe('Dark Mage')
    expect(rows.find((row) => row.label === 'Max HP')?.value).toBe(String(character.totalHp))
  })
})

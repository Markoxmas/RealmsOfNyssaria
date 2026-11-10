import { describe, expect, it } from 'vitest'
import { defaultMonstersConfig } from '@/config/default/loaders/monsters'
import { findMonsterDroppingItem } from '@/lib/monsters/findMonsterDroppingItem'

describe('findMonsterDroppingItem', () => {
  it('finds the first monster that drops the item with positive rate', () => {
    const monster = findMonsterDroppingItem('monkey-token', defaultMonstersConfig.monsters)

    expect(monster?.id).toBe('monkey')
  })

  it('returns undefined when no monster drops the item', () => {
    expect(findMonsterDroppingItem('nonexistent-item', defaultMonstersConfig.monsters)).toBeUndefined()
  })
})

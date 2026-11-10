import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { resolveMonsters } from '@/lib/monsters/resolveMonsters'

describe('resolveMonsters', () => {
  it('returns monsters in the requested order', () => {
    const resolved = resolveMonsters(['monkey', 'pirate'], defaultMonstersById)

    expect(resolved.map((m) => m.id)).toEqual(['monkey', 'pirate'])
  })

  it('skips unknown ids', () => {
    const resolved = resolveMonsters(['monkey', 'unknown', 'pirate'], defaultMonstersById)

    expect(resolved.map((m) => m.id)).toEqual(['monkey', 'pirate'])
  })
})

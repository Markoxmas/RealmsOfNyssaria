import { describe, expect, it } from 'vitest'
import { defaultMonstersById } from '@/config/default/loaders/monsters'
import { resolveBoss } from '@/lib/monsters/resolveBoss'

describe('resolveBoss', () => {
  it('returns undefined when boss id is omitted', () => {
    expect(resolveBoss(undefined, defaultMonstersById)).toBeUndefined()
  })

  it('returns a boss monster with respawnInterval', () => {
    const boss = resolveBoss('dragon', defaultMonstersById)

    expect(boss?.id).toBe('dragon')
    expect(boss?.respawnInterval.amount).toBeGreaterThan(0)
  })

  it('throws for unknown ids or non-boss monsters', () => {
    expect(() => resolveBoss('missing', defaultMonstersById)).toThrow('Unknown boss monster id')
    expect(() => resolveBoss('monkey', defaultMonstersById)).toThrow('referenced as a boss')
  })
})

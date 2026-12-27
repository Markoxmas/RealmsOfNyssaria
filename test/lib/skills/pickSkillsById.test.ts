import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { pickSkillsById } from '@/lib/skills/pickSkillsById'

describe('pickSkillsById', () => {
  it('returns only the requested known skills', () => {
    const picked = pickSkillsById(defaultSkillsById, new Set(['crushing-blow', 'missing-skill']))

    expect(Object.keys(picked)).toEqual(['crushing-blow'])
    expect(picked['crushing-blow']?.id).toBe('crushing-blow')
  })
})

import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { sanitizeSkillLoadout } from '@/lib/skills/sanitizeSkillLoadout'

describe('sanitizeSkillLoadout', () => {
  it('returns an empty loadout for non-arrays', () => {
    expect(sanitizeSkillLoadout(null, defaultSkillsById)).toEqual([
      null,
      null,
      null,
      null,
      null,
    ])
  })

  it('keeps known skills in their slots and drops unknown ids', () => {
    expect(
      sanitizeSkillLoadout(
        ['arcane-bolt', 'not-a-skill', null, 'ignite', 'arcane-bolt'],
        defaultSkillsById,
      ),
    ).toEqual(['arcane-bolt', null, null, 'ignite', null])
  })
})
import { describe, expect, it } from 'vitest'
import { replaceSkillIdInLoadout } from '@/lib/skills/replaceSkillIdInLoadout'

describe('replaceSkillIdInLoadout', () => {
  it('swaps the replaced skill id and leaves other slots unchanged', () => {
    expect(
      replaceSkillIdInLoadout(
        ['crushing-blow', 'arcane-bolt', null, null, null],
        'arcane-bolt',
        'arcane-bolt-ignite',
      ),
    ).toEqual(['crushing-blow', 'arcane-bolt-ignite', null, null, null])
  })

  it('returns the same slots when the replaced skill is not equipped', () => {
    expect(
      replaceSkillIdInLoadout(
        ['crushing-blow', null, null, null, null],
        'arcane-bolt',
        'arcane-bolt-ignite',
      ),
    ).toEqual(['crushing-blow', null, null, null, null])
  })
})

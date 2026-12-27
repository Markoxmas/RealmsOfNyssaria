import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { sanitizeSkillTreeRanks } from '@/lib/skills/sanitizeSkillTreeRanks'

describe('sanitizeSkillTreeRanks', () => {
  it('returns an empty object when raw ranks are missing', () => {
    expect(sanitizeSkillTreeRanks(undefined, defaultSkillTreesConfig.skillTrees)).toEqual({})
  })

  it('drops unknown nodes and clamps ranks to maxRanks', () => {
    expect(
      sanitizeSkillTreeRanks(
        {
          'warrior-crushing-blow': 4,
          'missing-node': 1,
          'warrior-venom-cut': 0,
          'warrior-critical-power': 9,
        },
        defaultSkillTreesConfig.skillTrees,
      ),
    ).toEqual({ 'warrior-crushing-blow': 1, 'warrior-critical-power': 5 })
  })
})

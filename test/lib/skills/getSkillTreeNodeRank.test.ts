import { describe, expect, it } from 'vitest'
import { getSkillTreeNodeRank } from '@/lib/skills/getSkillTreeNodeRank'

describe('getSkillTreeNodeRank', () => {
  it('returns 0 when the node has no spent ranks', () => {
    expect(getSkillTreeNodeRank({}, 'warrior-crushing-blow')).toBe(0)
  })

  it('returns the stored rank for a learned node', () => {
    expect(getSkillTreeNodeRank({ 'warrior-crushing-blow': 1 }, 'warrior-crushing-blow')).toBe(1)
  })
})

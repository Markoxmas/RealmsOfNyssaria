import { describe, expect, it } from 'vitest'
import { getSkillPointsUnspent } from '@/lib/skills/getSkillPointsUnspent'

describe('getSkillPointsUnspent', () => {
  it('gives one unspent point at level 1 with no ranks spent', () => {
    expect(getSkillPointsUnspent(1, {})).toBe(1)
  })

  it('subtracts spent ranks from character level', () => {
    expect(getSkillPointsUnspent(3, { 'warrior-crushing-blow': 1, 'warrior-venom-cut': 1 })).toBe(1)
  })

  it('never returns a negative unspent count', () => {
    expect(getSkillPointsUnspent(1, { 'warrior-crushing-blow': 1, 'warrior-venom-cut': 1 })).toBe(0)
  })

  it('adds bonus points on top of character level', () => {
    expect(getSkillPointsUnspent(1, {}, 19)).toBe(20)
  })
})

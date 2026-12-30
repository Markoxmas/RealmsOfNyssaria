import { describe, expect, it } from 'vitest'
import { isBossMonster } from '@/lib/monsters/isBossMonster'
import type { Monster } from '@/types/monsters/monster'

const baseMonster: Monster = {
  id: 'm',
  name: 'M',
  image: 'm-portrait',
  level: 1,
  hp: 10,
  atk: 1,
  skills: ['crushing-blow'],
  lowAtk: 1,
  highAtk: 1,
  lowGold: 0,
  highGold: 1,
  exp: 1,
}

describe('isBossMonster', () => {
  it('returns true when respawn is a positive integer', () => {
    expect(isBossMonster({ ...baseMonster, respawn: 30 })).toBe(true)
  })

  it('returns false when respawn is missing or invalid', () => {
    expect(isBossMonster(baseMonster)).toBe(false)
    expect(isBossMonster({ ...baseMonster, respawn: 0 })).toBe(false)
  })
})
